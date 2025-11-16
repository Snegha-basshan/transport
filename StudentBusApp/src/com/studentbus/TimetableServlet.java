package com.studentbus;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class TimetableServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String regNumber = request.getParameter("regNumber");
        String startDestination = request.getParameter("startDestination");
        String endDestination = request.getParameter("endDestination");

        String[] days = { "monday", "tuesday", "wednesday", "thursday", "friday" };

        try (Connection conn = DBConnection.getConnection()) {
            for (String day : days) {
                String start = request.getParameter(day + "Start");
                String end = request.getParameter(day + "End");

                PreparedStatement stmt = conn.prepareStatement(
                    "INSERT INTO timetable (reg_number, day, start_time, end_time, start_destination, end_destination) VALUES (?, ?, ?, ?, ?, ?)");
                stmt.setString(1, regNumber);
                stmt.setString(2, day);
                stmt.setString(3, start);
                stmt.setString(4, end);
                stmt.setString(5, startDestination);
                stmt.setString(6, endDestination);
                stmt.executeUpdate();
            }
            response.getWriter().write("Timetable submitted successfully.");
        } catch (Exception e) {
            e.printStackTrace();
            response.getWriter().write("Error: " + e.getMessage());
        }
    }
}
