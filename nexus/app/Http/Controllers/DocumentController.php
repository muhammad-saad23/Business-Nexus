<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\documents;


class DocumentController extends Controller
{    

    public function document(){

         $documents = documents::all();
        return inertia('Frontend/Document', [
            'documents' => $documents,
        ]);
    }

    public function createDocuments(Request $request)
    {
        $request->validate([
            'file_name' => 'required|file|mimes:pdf,doc,docx,xls,xlsx|max:5120',
        ]);

        $file = $request->file('file_name');

        $filename = $file->getClientOriginalName();
        $mimeType = $file->getClientOriginalExtension();
        $size     = $file->getSize();

        $file->move(public_path('documents/'), $filename);

        documents::create([
            'file_name' => $filename,
            'mime_type' => $mimeType,
            'size'      => $size,
            'path'      => 'documents/' . $filename,
        ]);

        return redirect()->route('documents.get')
            ->with('success', 'Document uploaded successfully!');
    }

    public function DeleteDocuments($id){
        $document = documents::findOrFail($id);

        $filePath = public_path($document->path);
        if (file_exists($filePath)) {
            File::delete($filePath);
        }
    
        $document->delete();
    
        return redirect()->route('documents.get')
            ->with('success', 'Document deleted successfully!');
    }
    
    public function download($id)
{
    $document = documents::findOrFail($id);

    $filePath = public_path('documents/' . $document->file_name);

    if (!file_exists($filePath)) {
        return redirect()->back()->with('error', 'File not found.');
    }

    return response()->download($filePath, $document->file_name);
}
    

    
}
