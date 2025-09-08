<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;
use App\Models\Transactions; 
use Stripe\Stripe;
use Stripe\Checkout\Session as CheckoutSession;

class TransactionController extends Controller
{
   
    public function payment(Request $request)
    {
        $transactions = Transactions::where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return inertia('Frontend/Transaction', [
            'transactions' => $transactions,
        ]);
    }


    public function deposit(Request $request)
    {
        $data = $request->validate([
            'amount'   => ['required', 'numeric', 'min:1'],
            'currency' => ['nullable', 'string', 'size:3'],
        ]);

        $currency = strtoupper($data['currency'] ?? 'USD');

        $tx = Transactions::create([
            'user_id'  => $request->user()->id,
            'type'     => 'deposit',
            'status'   => 'Pending',
            'amount'   => $data['amount'],
            'currency' => $currency,
            'gateway'  => 'stripe',
        ]);

        Stripe::setApiKey(config('services.stripe.secret'));

        $session = CheckoutSession::create([
            'payment_method_types' => ['card'],
            'line_items' => [[
                'price_data' => [
                    'currency' => $currency,
                    'product_data' => [
                        'name' => 'Wallet Deposit',
                    ],
                    'unit_amount' => $tx->amount * 100,
                ],
                'quantity' => 1,
            ]],
            'mode' => 'payment',
            'success_url' => route('payment.deposit.success') . '?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url'  => route('payment.deposit.cancel'),
        ]);

        $tx->update(['reference' => $session->id]);

        return response()->json(['redirect_url' => $session->url]);
    }

    public function depositSuccess(Request $request)
    {
        $sessionId = $request->query('session_id');

        $tx = Transactions::where('reference', $sessionId)->first();

        if ($tx && $tx->status === 'Pending') {
            $tx->update(['status' => 'Completed']);
        }

        return redirect()
            ->route('payment.get')
            ->with('success', 'Stripe payment successful!');
    }

  
    public function depositCancel()
    {
        return redirect()
            ->route('payment.get')
            ->with('error', 'Stripe payment was cancelled.');
    }

    
    public function withdraw(Request $request)
    {
        $data = $request->validate([
            'amount' => ['required', 'numeric', 'min:1'],
        ]);

        $tx = Transactions::create([
            'user_id'  => $request->user()->id,
            'type'     => 'withdraw',
            'status'   => 'Pending',
            'amount'   => $data['amount'],
            'currency' => 'USD',
            'gateway'  => 'stripe',
        ]);

        $tx->update(['status' => 'Completed']);

        return back()->with('success', 'Withdraw request processed.');
    }

    public function transfer(Request $request)
    {
        $data = $request->validate([
            'recipient_id' => ['required', 'exists:users,id'],
            'amount'       => ['required', 'numeric', 'min:1'],
        ]);

        $tx = Transactions::create([
            'user_id'  => $request->user()->id,
            'type'     => 'transfer',
            'status'   => 'Completed',
            'amount'   => $data['amount'],
            'currency' => 'USD',
            'gateway'  => 'stripe',
        ]);

        return back()->with('success', 'Transfer completed.');
    }
}
