<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Association;

class AssociationController extends Controller
{
    public function index()
    {
        return response()->json(Association::all());
    }

    public function store(Request $request)
    {
        $association = new Association();
        $association->name = $request->name;
        $association->save();

        return response()->json($association);
    }
}

