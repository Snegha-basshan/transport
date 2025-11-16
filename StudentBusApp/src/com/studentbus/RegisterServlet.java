package com.studentbus;
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class RegisterServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {
        try {
            Connection con = DBConnection.getConnection();
            String fullName = req.getParameter("regName");
            String regNumber = req.getParameter("regNumber");
            String email = req.getParameter("regEmail");
            String password = req.getParameter("regPassword");

            String query = "INSERT INTO users (full_name, reg_number, email, password) VALUES (?, ?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(query);
            ps.setString(1, fullName);
            ps.setString(2, regNumber);
            ps.setString(3, email);
            ps.setString(4, password);
            ps.executeUpdate();
            ps.close();
            con.close();

            res.getWriter().write("success");
        } catch (Exception e) {
            res.getWriter().write("error");
        }
    }
}
