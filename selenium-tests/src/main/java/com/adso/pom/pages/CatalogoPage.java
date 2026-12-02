package com.adso.pom.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

/**
 * PAGE OBJECT: CatalogoPage
 * Responsabilidad: Encapsular los localizadores e interacciones del catálogo
 * y carrito de compras del proyecto EcoPlantas.
 */
public class CatalogoPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    private final By gridPlantasHogar = By.id("home-plant-grid");
    private final By contadorCarrito = By.id("cart-count");
    private final By listaResumenCarrito = By.id("cart-items");
    private final By totalResumenCarrito = By.id("cart-total");
    private final By enlacePaginaCarrito = By.cssSelector("a[href='/static/cart.html']");
    private final By itemsPaginaCarrito = By.id("cart-page-items");
    private final By totalPaginaCarrito = By.id("cart-page-total");

    public CatalogoPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public void esperarCatalogoCargado() {
        wait.until(ExpectedConditions.presenceOfElementLocated(gridPlantasHogar));
        wait.until(ExpectedConditions.presenceOfElementLocated(By.cssSelector("[data-add-product='monstera']")));
    }

    public void agregarProductoAlCarrito(String productId) {
        By botonAgregar = By.cssSelector("[data-add-product='" + productId + "']");
        WebElement boton = wait.until(ExpectedConditions.presenceOfElementLocated(botonAgregar));
        ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block: 'center'});", boton);
        ((JavascriptExecutor) driver).executeScript("arguments[0].click();", boton);
    }

    public String obtenerContadorCarrito() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(contadorCarrito)).getText().trim();
    }

    public String obtenerTextoResumenCarrito() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(listaResumenCarrito)).getText();
    }

    public String obtenerTotalCarrito() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(totalResumenCarrito)).getText().trim();
    }

    public void irAPaginaCarrito() {
        WebElement enlace = wait.until(ExpectedConditions.elementToBeClickable(enlacePaginaCarrito));
        enlace.click();
        wait.until(ExpectedConditions.urlContains("cart.html"));
        wait.until(ExpectedConditions.visibilityOfElementLocated(itemsPaginaCarrito));
    }

    public String obtenerTextoPaginaCarrito() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(itemsPaginaCarrito)).getText();
    }

    public String obtenerTotalPaginaCarrito() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(totalPaginaCarrito)).getText().trim();
    }
}
