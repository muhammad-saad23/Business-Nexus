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
use App\Mail\RegisterMail;

class MailController extends Controller
{
    public function RegisterMail(){
        $user = User::first(); 
        $msg1 = "Welcome to Business Nexus 🎉";
        $msg2 = "Your account has been created successfully.";

        Mail::to($user->email)->send(new RegisterMail($user, $msg1, $msg2));

        return Redirect::route('login.get')->with('success', 'Test mail sent!');
    }
}
