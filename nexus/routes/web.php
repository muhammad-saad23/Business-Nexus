<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FrontendController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\MeetingController;
use App\Http\Controllers\VideoController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\MailController;
use Inertia\Inertia;


Route::controller(FrontendController::class)->group(function(){
    Route::middleware(['user_logout'])->group(function(){
        Route::get('/','dashboard')->name('home');
        Route::get('/user/profile','profile')->name('profile');
        Route::get('/startup','startup')->name('startup');
        Route::get('/FindInvestor','FindInvestor')->name('FindInvestor');
        Route::get('/settings','settings')->name('settings');
        Route::get('/help-support','support')->name('support');
    });
});

// Route::controller(MailController::class)->group(function(){
//     Route::middleware(['user_login'])->group(function(){        
//         Route::get('/send-mail','RegisterMail')->name('register.mail');
//     });
// });

Route::controller(DocumentController::class)->group(function(){
    Route::middleware(['user_logout'])->group(function(){        
        Route::get('/document','document')->name('documents.get');
        Route::post('/document/upload','CreateDocuments')->name('documents.store');        
        Route::delete('/document/delete/{id}','DeleteDocuments')->name('documents.delete');
        Route::get('/document/download/{id}','download')->name('documents.download');
    });
});

Route::controller(MeetingController::class)->group(function(){
    Route::middleware(['user_logout'])->group(function(){
        Route::get('/meeting','meeting')->name('meeting.get');
        Route::post('/meeting/add','CreateMeeting')->name('meeting.store');
        Route::delete('/meeting/delete/{id}','DeleteMeeting')->name('meeting.delete');
        Route::get('/meeting/edit/{id}','EditMeeting')->name('meeting.edit');
        Route::patch('/meeting/update/{id}','UpdateMeeting')->name('meeting.update');
        Route::patch('/meeting/status/{id}','updateStatus')->name('meeting.updateStatus');
    });
});

Route::controller(VideoController::class)->group(function(){
    Route::middleware(['user_logout'])->group(function(){
        Route::get('/video-call','video_call')->name('video.get');  
    });
});

Route::controller(TransactionController::class)->group(function(){
    Route::middleware(['user_logout'])->group(function(){
        Route::get('/payment','payment')->name('payment.get');
        Route::post('/payment/deposit','deposit')->name('payment.deposit');
        Route::get('/payment/deposit/success','depositSuccess')->name('payment.deposit.success');
        Route::get('/payment/deposit/cancel','depositCancel')->name('payment.deposit.cancel');
        Route::post('/payment/withdraw','withdraw')->name('payment.withdraw');
        Route::post('/payment/transfer','transfer')->name('payment.transfer');        
    });
});

Route::controller(AuthController::class)->group(function(){
    Route::middleware(['user_login'])->group(function(){
        Route::get('/userregister','register')->name('register.get');
        Route::post('/userregister','registerStore')->name('register.store');
        Route::get('/userlogin','login')->name('login.get');
        Route::post('/userlogin','loginStore')->name('login.store');
    });
    Route::middleware(['user_logout'])->group(function(){
        Route::get('/logout','logout')->name('logout.user');
    });
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
