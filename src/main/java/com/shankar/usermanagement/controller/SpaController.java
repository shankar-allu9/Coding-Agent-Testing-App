package com.shankar.usermanagement.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller to serve the React SPA for all non-API routes.
 * This enables client-side routing in the React application.
 */
@Controller
public class SpaController {

    /**
     * Forward all non-API, non-static resource requests to index.html
     * This allows React Router to handle the routing on the client side
     */
    @GetMapping(value = {
        "/",
        "/dashboard",
        "/accounts",
        "/transfers",
        "/beneficiaries",
        "/bills",
        "/scheduled-payments",
        "/more"
    })
    public String forward() {
        return "forward:/index.html";
    }
}
