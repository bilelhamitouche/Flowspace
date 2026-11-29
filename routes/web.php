<?php

use App\Http\Controllers\SocialLoginController;
use App\Http\Controllers\WorkspaceController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::inertia('/contact', 'contact-us')->name('contact');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('/dashboard', 'dashboard')->name('dashboard');
    Route::post('/workspace/switch', [WorkspaceController::class, 'switch'])->name('workspace.switch');
});

Route::get('/auth/google', [SocialLoginController::class, 'redirect'])
    ->name('auth.google');

Route::get('/auth/google/callback', [SocialLoginController::class, 'callback'])
    ->name('auth.google.callback');
