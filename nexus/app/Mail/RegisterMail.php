<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class RegisterMail extends Mailable
{
    use Queueable, SerializesModels;

    public $user;
    public $msg1;
    public $msg2;

    /**
     * Create a new message instance.
     */
    public function __construct($user, $msg1, $msg2)
    {
        $this->user = $user;
        $this->msg1 = $msg1;
        $this->msg2 = $msg2;
    }

    /**
     * Build the message.
     */
    public function build()
    {
        return $this->subject('Welcome to Business Nexus')
                    ->view('register.mail');
    }
}
