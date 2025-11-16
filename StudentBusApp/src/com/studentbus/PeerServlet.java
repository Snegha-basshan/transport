package com.studentbus;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class PeerServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String destination = request.getParameter("destination").toLowerCase().trim();
        String timing = request.getParameter("timing").trim();

        try (Connection conn = DBConnection.getConnection()) {
            PreparedStatement stmt = conn.prepareStatement(
                "SELECT name, contact, days, timing FROM peers WHERE LOWER(destination) = ? AND timing = ?");
            stmt.setString(1, destination);
            stmt.setString(2, timing);

            ResultSet rs = stmt.executeQuery();
            PrintWriter out = response.getWriter();
            while (rs.next()) {
                out.println("<li><strong>" + rs.getString("name") + "</strong> - " +
                            "Contact: " + rs.getString("contact") + "<br>📍 Destination: " + destination +
                            "<br>📅 Days: " + rs.getString("days") + "<br>⏰ Timing: " + rs.getString("timing") + "</li>");
            }

            if (!rs.isBeforeFirst()) {
                out.println("<li>No peers found.</li>");
            }
        } catch (Exception e) {
            e.printStackTrace();
            response.getWriter().write("Error: " + e.getMessage());
        }
    }
}
