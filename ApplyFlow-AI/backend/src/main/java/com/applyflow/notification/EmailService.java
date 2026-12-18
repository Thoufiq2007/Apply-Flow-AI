package com.applyflow.notification;

import com.applyflow.config.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/**
 * Sends email when SMTP is configured (MAIL_HOST). Otherwise the message is logged,
 * so password-reset links remain usable in local development.
 */
@Service
public class EmailService {
    private static final Logger log = LoggerFactory.getLogger(EmailService.class);
    private final ObjectProvider<JavaMailSender> sender;
    private final AppProperties props;
    private final String mailHost;

    public EmailService(ObjectProvider<JavaMailSender> sender, AppProperties props,
                        @Value("${spring.mail.host:}") String mailHost) {
        this.sender = sender;
        this.props = props;
        this.mailHost = mailHost;
    }

    @Async
    public void send(String to, String subject, String body) {
        JavaMailSender s = sender.getIfAvailable();
        if (s == null || mailHost == null || mailHost.isBlank()) {
            log.info("[EMAIL not sent: SMTP not configured] to={} subject={}\n{}", to, subject, body);
            return;
        }
        try {
            SimpleMailMessage m = new SimpleMailMessage();
            m.setFrom(props.getMailFrom());
            m.setTo(to);
            m.setSubject(subject);
            m.setText(body);
            s.send(m);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }
}
