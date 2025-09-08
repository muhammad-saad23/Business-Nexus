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
use App\Models\meeting;

class MeetingController extends Controller
{
    

    public function CreateMeeting(Request $request){
        $validated = $request->validate([
            'meeting_name' => 'required|string|max:255',
            'meeting_date' => 'required|string',
            'meeting_time' => 'required|string',
        ]);

        $validated['user_id'] = auth()->id();
        $meeting = meeting::create($validated);

        return redirect()->back()->with('success', 'Meeting added successfully!');

    }

    public function meeting(){
        $meeting=meeting::all();
        return inertia::render('Frontend/Meeting',[
            'meetings'=>$meeting,
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $meeting = meeting::findOrFail($id);
        $meeting->status = $request->status;
        $meeting->save();

        return redirect()->back()->with('success', 'Meeting status updated!');
    }

    public function DeleteMeeting($id){
        $meeting = meeting::findOrFail($id);
        $meeting->delete();
        return redirect()->back()->with('danger','Meeting is cancel');
    }

    public function UpdateMeeting(Request $request, $id)
{
    $validated = $request->validate([
        'meeting_name' => 'required|string|max:255',
        'meeting_date' => 'required|string',
        'meeting_time' => 'required|string',
    ]);

    $meeting = Meeting::findOrFail($id);
    $meeting->update($validated);

    return redirect()->back()->with('success', 'Meeting updated successfully!');
}

}
