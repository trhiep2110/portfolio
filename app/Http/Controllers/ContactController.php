<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index()
    {
        return view('contact');
    }


    public function store(Request $request)
    {
        $validated = $request->validate(
            [
                'name' => [
                    'required',
                    'string',
                    'max:100',
                ],

                'email' => [
                    'required',
                    'email',
                    'max:150',
                ],

                'phone' => [
                    'nullable',
                    'string',
                    'max:30',
                ],

                'subject' => [
                    'nullable',
                    'string',
                    'max:200',
                ],

                'message' => [
                    'required',
                    'string',
                    'min:10',
                    'max:5000',
                ],
            ],
            [
                'name.required' =>
                'Vui lòng nhập họ tên.',

                'email.required' =>
                'Vui lòng nhập email.',

                'email.email' =>
                'Email không đúng định dạng.',

                'message.required' =>
                'Vui lòng nhập nội dung.',

                'message.min' =>
                'Nội dung cần ít nhất 10 ký tự.',
            ]
        );


        Contact::create($validated);


        return back()->with(
            'success',
            'Cảm ơn bạn. Tin nhắn đã được gửi thành công.'
        );
    }
}
