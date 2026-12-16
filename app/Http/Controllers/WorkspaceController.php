<?php

namespace App\Http\Controllers;

use App\Models\Workspace;
use App\Models\WorkspaceMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WorkspaceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $validated = $request->validate([
            'name' => ['required', 'string'],
            'description' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $user) {
            $workspace = Workspace::create($validated);
            WorkspaceMember::create([
                'user_id' => $user->id,
                'workspace_id' => $workspace->id,
            ]);

            $user->update([
                'current_workspace_id' => $workspace->id,
            ]);
        });

        return redirect()->intended(route('workspaces.show', [
            'workspace' => $user->current_workspace_id,
        ]));
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return inertia('workspaces/workspace', [
            'workspace' => $id,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function switch(Request $request)
    {
        $validated = $request->validate([
            'workspace_id' => ['required', 'integer'],
        ]);

        $user = $request->user();

        $user->workspaces()->whereKey($validated['workspace_id'])->firstOrFail();

        $user->update([
            'current_workspace_id' => $validated['workspace_id'],
        ]);

        return redirect()->intended(route('workspaces.show', [
            'workspace' => $user->current_workspace_id,
        ]));
    }
}
