<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserPreferencesController extends Controller
{
    public function update(Request $request)
    {
        $validated = $request->validate([
            'theme' => ['sometimes', 'required', Rule::in(['light', 'dark', 'system'])],
            'locale' => ['sometimes', 'nullable', Rule::in(['ar', 'fr', 'en'])],
            'timezone' => ['sometimes', 'nullable', 'timezone'],
        ]);

        $request->user()->preferences()->updateOrCreate([], $validated);

        return back();
    }
}
