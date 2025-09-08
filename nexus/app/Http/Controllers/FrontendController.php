<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\documents;
use App\Models\User;

class FrontendController extends Controller
{
    public function dashboard(){
        return inertia::render('Frontend/Dashboard');
    }

    public function settings(){
        return Inertia::render('Frontend/Setting', [
            'auth' => [
                'user' => Auth::user(), 
            ],
        ]);
    }

    public function support(){
        return inertia::render('Frontend/Support');
    }

    public function FindInvestor(){
        $investors = User::where('role', 'investor')
        ->select('*')         
        ->get();

        return inertia::render('Frontend/FindInvestor',[
            'auth' => [
                'user' => Auth::user()->role==='investor', 
            ],
            'investors' => $investors,
        ]);
    }

    public function profile(){
        return Inertia::render('Frontend/Profile', [
            'auth' => [
                'user' => Auth::user(), 
            ],
        ]);
    }

    public function startup(){
        $document=documents::all();
        return Inertia::render('Frontend/Startup', [
            'auth' => [
                'user' => Auth::user(), 
            ],
            'documents'=>$document,
        ]);
    }

    
}
