<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use App\Mail\RegisterMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;;
use App\Models\User;

class AuthController extends Controller
{
    public function register(){
        return inertia::render('Frontend/Register');

    }

    public function registerStore(Request $req){
        $req->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'role' => 'required|in:entrepreneur,investor',
            'password' => 'required|confirmed',
            // 'agreeToTerms' => 'accepted'
        ]);

        $register=new User();
        $register->name=$req['name'];
        $register->role=$req['role'];
        $register->email=$req['email'];       
        $register->password=$req['password'];

        if ($register->save()) {
            // $msg1 = "Welcome to Business Nexus 🎉";
            // $msg2 = "Your account has been created successfully.";

            
        // Mail::to($register->email)->send(new RegisterMail($register, $msg1, $msg2));
            return Redirect::route('login.get');            
        }
    }

    public function login(){
        return inertia::render('Frontend/Login');

    }

    public function loginStore(Request $req){
        $req->validate([
            'email' => 'required|email',
            'password' => 'required',
            'role' => ['required', 'in:entrepreneur,investor'],
        ]);
    
        if (Auth::attempt($req->only('email','password'))) {
            $req->session()->regenerate();
            
            $user = Auth::User();
            
            if ($user->role !== $req->role) {
                Auth::logout();
                return redirect()->back()->with('error', 'Your Role is invalid.');
            }

            session()->put('id',$user->id);
            session()->put('name',$user->name);
            session()->put('email',$user->email);
            session()->put('role',$user->role);
    
            return redirect()->route('home')->with('message', 'Login successful!');
        }
        return redirect()->back()->with('error', 'Invalid email or password.');
    } 

    public function logout(){
        Auth::logout();
        session()->forget('id');
        session()->forget('email');
        session()->forget('name');
        session()->forget('role');        
        return redirect()->route('login.get');
    }
}
