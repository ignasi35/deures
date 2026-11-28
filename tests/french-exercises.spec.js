const {test, expect} = require("@playwright/test");

test("French counting exercise lists numbers and provides printable practice", async ({page}) => {
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.addInitScript(() => {
        window.__printCalls = 0;
        window.print = () => {
            window.__printCalls += 1;
        };
    });

    await page.goto("/index.html");
    await page.getByRole("link", {name: "Francès"}).click();
    await expect(page.getByRole("heading", {name: "Francès"})).toBeVisible();
    await page.getByRole("link", {name: "Comptar de l’1 al 20"}).click();

    const numbers = await page.locator(".number-list li").allInnerTexts();
    expect(numbers.map(text => text.trim().replace(/\s+/g, " "))).toEqual([
        "1 un", "2 deux", "3 trois", "4 quatre", "5 cinq",
        "6 six", "7 sept", "8 huit", "9 neuf", "10 dix",
        "11 onze", "12 douze", "13 treize", "14 quatorze", "15 quinze",
        "16 seize", "17 dix-sept", "18 dix-huit", "19 dix-neuf", "20 vingt",
    ]);
    await expect(page.getByRole("textbox")).toHaveCount(10);
    await expect(page.getByRole("textbox", {name: "Escriu el nombre 20 en francès"}))
        .toBeVisible();

    const pdf = await page.pdf({preferCSSPageSize: true});
    const pageSizes = [...pdf.toString("latin1").matchAll(
        /\/MediaBox\s*\[\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*\]/g
    )].map(([, left, bottom, right, top]) => ({
        width: Number(right) - Number(left),
        height: Number(top) - Number(bottom),
    }));
    expect(pageSizes).toHaveLength(1);
    expect(pageSizes[0].width).toBeCloseTo(595.28, 0);
    expect(pageSizes[0].height).toBeCloseTo(841.89, 0);

    await page.locator("#print-worksheet").click();
    await expect.poll(() => page.evaluate(() => window.__printCalls)).toBe(1);
    await page.emulateMedia({media: "print"});
    await expect(page.locator(".actions")).toBeHidden();
    await expect.poll(() => page.locator(".number-list").evaluate(element =>
        getComputedStyle(element).gridTemplateColumns.split(/\s+/).length
    )).toBe(5);
    expect(pageErrors).toEqual([]);
});
