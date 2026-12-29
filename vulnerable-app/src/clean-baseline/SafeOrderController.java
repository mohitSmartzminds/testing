package com.repoguard.lab.clean;

import java.security.SecureRandom;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import javax.xml.XMLConstants;
import javax.xml.parsers.DocumentBuilderFactory;

/**
 * Clean baseline Java service class for false-positive testing.
 */
public class SafeOrderController {
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    public ResultSet findOrderSafe(Connection conn, String orderId) throws Exception {
        PreparedStatement ps = conn.prepareStatement(
                "SELECT id, total_cents, status FROM orders WHERE id = ?");
        ps.setString(1, orderId);
        return ps.executeQuery();
    }

    public DocumentBuilderFactory createHardenedXmlFactory() throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        factory.setFeature(XMLConstants.FEATURE_SECURE_PROCESSING, true);
        factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        factory.setXIncludeAware(false);
        factory.setExpandEntityReferences(false);
        return factory;
    }

    public byte[] encryptNoteGcm(byte[] plaintext, byte[] keyBytes, byte[] iv) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(keyBytes, "AES"), new GCMParameterSpec(128, iv));
        return cipher.doFinal(plaintext);
    }

    public String nextOrderTokenSafe() {
        byte[] bytes = new byte[24];
        SECURE_RANDOM.nextBytes(bytes);
        return "ord_" + Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
