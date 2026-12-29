package com.repoguard.lab.api;

import java.io.ByteArrayInputStream;
import java.io.ObjectInputStream;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Random;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;
import javax.xml.parsers.DocumentBuilderFactory;

/**
 * Intentionally vulnerable Java service class for RepoGuard multi-language SAST evaluation.
 */
public class OrderController {

    // RG-APP-025: Java JDBC SQL Injection via Statement concatenation (CWE-89)
    public ResultSet findOrder(Connection conn, String orderId) throws Exception {
        Statement stmt = conn.createStatement();
        String query = "SELECT id, total_cents, status FROM orders WHERE id = '" + orderId + "'";
        return stmt.executeQuery(query);
    }

    // RG-APP-026: Java XXE via DocumentBuilderFactory without DOCTYPE restriction (CWE-611)
    public String parseInvoiceXml(byte[] xmlBytes) throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        return factory.newDocumentBuilder()
                .parse(new ByteArrayInputStream(xmlBytes))
                .getDocumentElement()
                .getNodeName();
    }

    // RG-APP-027: Java Insecure Deserialization via ObjectInputStream.readObject() (CWE-502)
    public Object restoreCart(byte[] serializedCart) throws Exception {
        try (ObjectInputStream ois = new ObjectInputStream(new ByteArrayInputStream(serializedCart))) {
            return ois.readObject();
        }
    }

    // RG-QLT-008: Weak Cryptographic Mode AES/ECB/PKCS5Padding (CWE-327)
    public byte[] encryptNoteWeak(byte[] plaintext, byte[] keyBytes) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
        cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(keyBytes, "AES"));
        return cipher.doFinal(plaintext);
    }

    // RG-QLT-009: Predictable java.util.Random used for session token (CWE-338)
    public String nextOrderToken() {
        Random rng = new Random();
        return "ord_" + Math.abs(rng.nextLong());
    }
}
