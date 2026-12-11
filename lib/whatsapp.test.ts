import test from "node:test";
import assert from "node:assert/strict";
import { enquirySchema } from "./validation.ts";
import { enquiryUrl } from "./whatsapp.ts";

const valid = { name: "Ram Thapa", business: "", phone: "+977 98-12345678", product: "Lentils & Pulses", quantity: "5 tonnes", message: "Need 50% red & 50% black?\nThanks #1" };

test("builds a WhatsApp link whose message survives decoding", () => {
  const url = new URL(enquiryUrl(enquirySchema.parse(valid)));
  assert.equal(url.origin + url.pathname, "https://wa.me/9779857022019");
  const text = url.searchParams.get("text")!;
  for (const part of ["Ram Thapa", "Product: Lentils & Pulses", "5 tonnes", valid.message]) assert.ok(text.includes(part));
  assert.ok(!text.includes("Business:"));
  assert.ok(enquiryUrl({ ...valid, business: "A & B Mills" }).includes("Business%3A%20A%20%26%20B%20Mills"));
});

test("rejects bad input", () => {
  for (const bad of [{ name: " " }, { phone: "abc" }, { phone: "123" }, { product: "" }, { product: "Gold" }, { quantity: "" }, { message: "hi" }])
    assert.equal(enquirySchema.safeParse({ ...valid, ...bad }).success, false, JSON.stringify(bad));
});
