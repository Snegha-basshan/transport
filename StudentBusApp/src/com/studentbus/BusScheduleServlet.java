package com.studentbus;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;
import java.util.*;

public class BusScheduleServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String startTime = request.getParameter("startTime");
        String endTime = request.getParameter("endTime");
        String startDestination = request.getParameter("startDestination");
        String endDestination = request.getParameter("endDestination");

        response.setContentType("application/json");
        PrintWriter out = response.getWriter();

        try {
            Connection conn = DBConnection.getConnection();
            PreparedStatement ps = conn.prepareStatement(
                "SELECT * FROM buses WHERE start_destination=? AND end_destination=? AND departure_time BETWEEN ? AND ?"
            );
            ps.setString(1, startDestination);
            ps.setString(2, endDestination);
            ps.setString(3, startTime);
            ps.setString(4, endTime);

            ResultSet rs = ps.executeQuery();
            StringBuilder json = new StringBuilder("[");
            while (rs.next()) {
                json.append("{")
                    .append("\"bus_number\":\"").append(rs.getString("bus_number")).append("\",")
                    .append("\"bus_name\":\"").append(rs.getString("bus_name")).append("\",")
                    .append("\"start\":\"").append(rs.getString("start_destination")).append("\",")
                    .append("\"end\":\"").append(rs.getString("end_destination")).append("\",")
                    .append("\"time\":\"").append(rs.getString("departure_time")).append("\"")
                    .append("},");
            }
            if (json.length() > 1) json.deleteCharAt(json.length() - 1);
            json.append("]");
            out.print(json.toString());

            rs.close();
            ps.close();
            conn.close();
        } catch (Exception e) {
            out.print("[]");  // Return empty on error
            e.printStackTrace();
        }
    }
}
