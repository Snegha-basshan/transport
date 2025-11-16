package com.studentbus;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class FeedbackServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String regNumber = request.getParameter("regNumber");
        String feedback = request.getParameter("feedback");

        try (Connection conn = DBConnection.getConnection()) {
            PreparedStatement stmt = conn.prepareStatement("INSERT INTO feedback (reg_number, feedback) VALUES (?, ?)");
            stmt.setString(1, regNumber);
            stmt.setString(2, feedback);
            stmt.executeUpdate();

            response.getWriter().write("Thank you for your feedback!");
        } catch (Exception e) {
            e.printStackTrace();
            response.getWriter().write("Error: " + e.getMessage());
        }
    }
}
