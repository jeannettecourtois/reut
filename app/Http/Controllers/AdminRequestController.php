<?php

namespace App\Http\Controllers;


use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\AdminRequest;

class AdminRequestController extends Controller
{
    //getting all admin requests
    public function index()
    {
        $requests = AdminRequest::with('student')->get(); 
        return response()->json($requests);
    }

    //showing a specific admin request
    public function show($id)
    {
        $adminRequest = AdminRequest::findOrFail($id);
        return response()->json($adminRequest);
    }

    public function store(Request $request)
    {
        $validated  = $request->validate([
            'status_requested' => 'required|in:MEMBER,PRESIDENT,PAE,POLES,BDE,VICE_PRESIDENT',
            'student_id' => 'required|uuid|exists:students,id',
            'association_id' => 'nullable|exists:associations,id',
            'note' => 'nullable|string|max:255',
        ]);
        $adminRequest = new AdminRequest();
        $adminRequest->status_requested = $request->status_requested;
        $adminRequest->student_id = $request->student_id;
        $adminRequest->association_id = $request->association_id;
        $adminRequest->note = $request->note;
        $adminRequest->save();

        return response()->json($adminRequest, 201);

    }
    public function update(Request $request, $id)
    {
        $adminRequest = AdminRequest::findOrFail($id);
        $adminRequest->update($request->all());
        return response()->json($adminRequest);
    }

}
