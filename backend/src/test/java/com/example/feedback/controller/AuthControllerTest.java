package com.example.feedback.controller;

import com.example.feedback.dto.AuthResponse;
import com.example.feedback.dto.LoginRequest;
import com.example.feedback.dto.RegisterRequest;
import com.example.feedback.entity.User;
import com.example.feedback.service.AuthService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @Test
    void testRegisterSuccess() throws Exception {
        RegisterRequest req = new RegisterRequest();
        req.setUsername("rohitk");
        req.setEmail("rohit@anurag.edu.in");
        req.setPassword("Password123");
        req.setFullName("K. Rohit");
        req.setRole("STUDENT");
        req.setDepartment("Computer Science & Engineering (CSE)");

        AuthResponse resp = new AuthResponse("mock.jwt.token", "rohitk", "rohit@anurag.edu.in", "K. Rohit", "ROLE_STUDENT", "Computer Science & Engineering (CSE)");
        when(authService.register(any(RegisterRequest.class))).thenReturn(resp);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").value("mock.jwt.token"))
                .andExpect(jsonPath("$.username").value("rohitk"))
                .andExpect(jsonPath("$.role").value("ROLE_STUDENT"));
    }

    @Test
    void testRegisterDuplicateUsernameFails() throws Exception {
        RegisterRequest req = new RegisterRequest();
        req.setUsername("duplicate_user");
        req.setEmail("dup@anurag.edu.in");
        req.setPassword("Password123");
        req.setFullName("Duplicate User");
        req.setRole("STUDENT");

        when(authService.register(any(RegisterRequest.class)))
                .thenThrow(new IllegalArgumentException("Username 'duplicate_user' is already taken"));

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Username 'duplicate_user' is already taken"));
    }

    @Test
    void testLoginSuccess() throws Exception {
        LoginRequest req = new LoginRequest("rohitk", "Password123");
        AuthResponse resp = new AuthResponse("mock.jwt.token", "rohitk", "rohit@anurag.edu.in", "K. Rohit", "ROLE_STUDENT", "CSE");
        when(authService.login(any(LoginRequest.class))).thenReturn(resp);

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("mock.jwt.token"))
                .andExpect(jsonPath("$.username").value("rohitk"));
    }

    @Test
    void testLoginBadCredentialsReturns401() throws Exception {
        LoginRequest req = new LoginRequest("rohitk", "WrongPassword");
        when(authService.login(any(LoginRequest.class)))
                .thenThrow(new IllegalArgumentException("Invalid username or password"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid username or password"));
    }

    @Test
    @WithMockUser(username = "admin_user", roles = {"ADMIN"})
    void testGetCurrentUser() throws Exception {
        User user = new User("admin_user", "admin@anurag.edu.in", "hash", "Admin Officer", "ROLE_ADMIN", "Administration");
        when(authService.getProfile("admin_user")).thenReturn(user);

        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("admin_user"))
                .andExpect(jsonPath("$.role").value("ROLE_ADMIN"));
    }
}
