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
use App\Models\User;

class VideoController extends Controller
{
    public function video_call(){
        return Inertia::render('Frontend/VideoCall',[
            'users'=>User::where('id','!=',auth()->id())->orderBy('created_at','desc')->get(),
        ]);
    }
}
