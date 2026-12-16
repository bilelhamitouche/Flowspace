<?php

namespace App\Http\Responses;

use Illuminate\Http\RedirectResponse;
use Laravel\Fortify\Contracts\LoginResponse;
use Laravel\Fortify\Contracts\RegisterResponse;

class WorkspaceRedirectResponse implements LoginResponse, RegisterResponse
{
    public function toResponse($request): RedirectResponse
    {
        $user = $request->user();

        if (! $user->current_workspace_id) {
            return redirect()->route('login');
        }

        return redirect()->route('workspace.projects', [
            'workspace' => $user->current_workspace_id,
        ]);
    }
}
