package com.blog.blogapi;

import org.springframework.beans.factory.annotation.Value;
import jakarta.annotation.PostConstruct;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BlogApiApplication {

    @Value("${spring.data.mongodb.uri:NOT_FOUND}")
    private String uri;

    public static void main(String[] args) {
        SpringApplication.run(BlogApiApplication.class, args);
    }

    @PostConstruct
    public void checkUri() {
        System.out.println("🔥 MONGO URI = " + uri);
    }
}