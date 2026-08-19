<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;

Route::get('/', function () {
    $projects = collect(config('portfolio.projects', []))->take(2)->values();
    return view('home', compact('projects'));
})->name('home');


Route::get('/projects', function () {
    $projects = collect(config('portfolio.projects', []));
    return view('projects', compact('projects'));
})->name('projects');


Route::get('/about', function () {
    $about = config('portfolio.about', []);
    return view('about', compact('about'));
})->name('about');



Route::get('/contact', [ContactController::class, 'index'])->name('contact');

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
