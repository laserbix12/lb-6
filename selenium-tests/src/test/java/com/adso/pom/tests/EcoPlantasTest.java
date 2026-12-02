package com.adso.pom.tests;

import com.adso.pom.pages.CatalogoPage;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import java.io.File;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * TEST CLASS: EcoPlantasTest
 * Responsabilidad: Definir los casos de prueba funcionales E2E para EcoPlantas
 * aplicando el patrón Page Object Model (POM) con JUnit 5 en modo Headless.
 */
public class EcoPlantasTest {

    private WebDriver driver;
    private CatalogoPage catalogoPage;

    @BeforeEach
    public void setUp() {
        ChromeOptions options = new ChromeOptions();

        // Si se ejecuta dentro del contenedor Linux (Jenkins/Docker), usa Chromium del sistema
        File chromiumLinux = new File("/usr/bin/chromium");
        if (chromiumLinux.exists()) {
            options.setBinary("/usr/bin/chromium");
            System.setProperty("webdriver.chrome.driver", "/usr/bin/chromedriver");
        }

        // Banderas obligatorias para ejecución desatendida (Headless) en servidores CI
        options.addArguments("--headless=new");
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        options.addArguments("--window-size=1920,1080");
        options.addArguments("--remote-allow-origins=*");

        driver = new ChromeDriver(options);

        String appUrl = System.getProperty("app.url", "http://127.0.0.1:8000/static/index.html");
        driver.get(appUrl);

        // Instanciar el Page Object pasando el driver activo
        catalogoPage = new CatalogoPage(driver);
    }

    @Test
    @DisplayName("CP01 - Agregar plantas al carrito y verificar resumen en EcoPlantas")
    public void testAgregarPlantasAlCarrito() {
        System.out.println("Ejecutando CP01 EcoPlantas con Patrón POM en modo Headless...");

        // 1. Esperar a que cargue el catálogo de plantas
        catalogoPage.esperarCatalogoCargado();

        // 2. Agregar dos productos del catálogo al carrito
        catalogoPage.agregarProductoAlCarrito("monstera");
        catalogoPage.agregarProductoAlCarrito("echeveria");

        // 3. Validar el contador y el resumen rápido del carrito
        String contador = catalogoPage.obtenerContadorCarrito();
        System.out.println("Contador del carrito: " + contador);
        assertEquals("2", contador, "LA PRUEBA FALLÓ: El contador del carrito debía ser 2.");

        // 4. Navegar a la página del carrito y validar persistencia y productos
        catalogoPage.irAPaginaCarrito();
        String contenidoCarrito = catalogoPage.obtenerTextoPaginaCarrito();
        String totalCarrito = catalogoPage.obtenerTotalPaginaCarrito();
        System.out.println("Contenido del carrito:\n" + contenidoCarrito);
        System.out.println("Total del carrito: " + totalCarrito);

        // 5. Aserción JUnit 5: Validar que el producto agregado aparece en el carrito
        assertTrue(contenidoCarrito.contains("palabra_inexistente"),
                "LA PRUEBA FALLÓ: El producto esperado no aparece en el carrito de EcoPlantas.");
        assertTrue(contenidoCarrito.contains("Suculenta Echeveria"),
                "LA PRUEBA FALLÓ: El segundo producto esperado no aparece en el carrito.");

        System.out.println("PRUEBA PASÓ: Flujo de catálogo y carrito verificado correctamente.");
    }

    @AfterEach
    public void tearDown() {
        if (driver != null) {
            System.out.println("Cerrando sesión de Chrome Headless...");
            driver.quit();
        }
    }
}
