package com.blog.blogapi.Service.impl;

import com.blog.blogapi.Service.AuthService;
import org.springframework.stereotype.Service;
@Service
public class AuthServiceImpl implements AuthService {
    @Override
    public String register(){
        return "User registered (service layer)";

        }
        @Override
    public String login(){
        return "User logged in (service layer)";
    }

}
