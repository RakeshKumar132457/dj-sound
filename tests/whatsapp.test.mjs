import assert from "node:assert/strict";
import test from "node:test";
import {
  buildWhatsAppUrl,
  formatDjInquiryMessage,
} from "../src/lib/whatsapp.ts";

test("formatDjInquiryMessage formats clean English booking message", () => {
  const msg = formatDjInquiryMessage({
    name: "  Vikram Singh ",
    phone: "+91 98290 11111",
    village: "Jasol",
    eventType: "Shadi & Sangeet",
    date: "2026-11-24",
    guests: "~500 Guests",
    notes: "Need truss + DG",
    locale: "en",
  });

  assert.match(msg, /Namaste Mahadev DJ Sound/);
  assert.match(msg, /Name: Vikram Singh/);
  assert.match(msg, /Village \/ City: Jasol/);
  assert.match(msg, /Setup & Notes: Need truss \+ DG/);
});

test("formatDjInquiryMessage formats Hindi Devanagari booking message", () => {
  const msg = formatDjInquiryMessage({
    name: "महेश जोशी",
    phone: "9829012345",
    village: "भद्राजून",
    eventType: "भजन संध्या / जागरण",
    date: "",
    guests: "लगभग 400 मेहमान",
    notes: "",
    locale: "hi",
  });

  assert.match(msg, /नमस्ते महादेव डीजे साउंड/);
  assert.match(msg, /गांव \/ शहर: भद्राजून/);
  assert.match(msg, /लचीली/);
});

test("buildWhatsAppUrl cleans phone digits and encodes text safely", () => {
  const url = buildWhatsAppUrl("+91 98290-00000", "Shadi & Baraat!");
  assert.equal(
    url,
    "https://wa.me/919829000000?text=Shadi%20%26%20Baraat!"
  );
});
