package com.studentbus;
import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class LoginServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {
        try {
            Connection con = DBConnection.getConnection();
            String regNumber = req.getParameter("loginRegNumber");
            String password = req.getParameter("loginPassword");

            String query = "SELECT * FROM users WHERE reg_number=? AND password=?";
            PreparedStatement ps = con.prepareStatement(query);
            ps.setString(1, regNumber);
            ps.setString(2, password);

            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                res.getWriter().write("success");
            } else {
                res.getWriter().write("invalid");
            }

            ps.close();
            con.close();
        } catch (Exception e) {
            res.getWriter().write("error");
        }
    }
}
