package com.applyflow.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public class AppProperties {
    private final Jwt jwt = new Jwt();
    private final Cors cors = new Cors();
    private String frontendUrl = "http://localhost:5173";
    private String mailFrom = "no-reply@applyflow.ai";
    private int passwordResetMinutes = 30;
    private boolean seedDemoUsers = false;

    public static class Jwt {
        private String secret;
        private int accessTokenMinutes = 30;
        private int refreshTokenDays = 7;
        public String getSecret() { return secret; }
        public void setSecret(String secret) { this.secret = secret; }
        public int getAccessTokenMinutes() { return accessTokenMinutes; }
        public void setAccessTokenMinutes(int v) { this.accessTokenMinutes = v; }
        public int getRefreshTokenDays() { return refreshTokenDays; }
        public void setRefreshTokenDays(int v) { this.refreshTokenDays = v; }
    }

    public static class Cors {
        private String allowedOrigins = "http://localhost:5173";
        public String getAllowedOrigins() { return allowedOrigins; }
        public void setAllowedOrigins(String v) { this.allowedOrigins = v; }
    }

    public Jwt getJwt() { return jwt; }
    public Cors getCors() { return cors; }
    public String getFrontendUrl() { return frontendUrl; }
    public void setFrontendUrl(String v) { this.frontendUrl = v; }
    public String getMailFrom() { return mailFrom; }
    public void setMailFrom(String v) { this.mailFrom = v; }
    public int getPasswordResetMinutes() { return passwordResetMinutes; }
    public void setPasswordResetMinutes(int v) { this.passwordResetMinutes = v; }
    public boolean isSeedDemoUsers() { return seedDemoUsers; }
    public void setSeedDemoUsers(boolean v) { this.seedDemoUsers = v; }
}
