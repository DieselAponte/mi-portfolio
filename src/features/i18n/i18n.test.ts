import { describe, it, expect, beforeEach } from "vitest";
import { homeLocaleEs } from "../home/locales/es";
import { homeLocaleEn } from "../home/locales/en";
import { experienceLocaleEs } from "../experience/locales/es";
import { experienceLocaleEn } from "../experience/locales/en";
import { sharedLocaleEs } from "../shared/locales/es";
import { sharedLocaleEn } from "../shared/locales/en";

describe("i18n Locale Dictionaries Integrity", () => {
  it("should have matching key structure between ES and EN in shared locale", () => {
    expect(Object.keys(sharedLocaleEs.nav)).toEqual(Object.keys(sharedLocaleEn.nav));
    expect(Object.keys(sharedLocaleEs.common)).toEqual(Object.keys(sharedLocaleEn.common));
    expect(Object.keys(sharedLocaleEs.footer)).toEqual(Object.keys(sharedLocaleEn.footer));
  });

  it("should have matching key structure between ES and EN in home locale", () => {
    expect(Object.keys(homeLocaleEs.hero)).toEqual(Object.keys(homeLocaleEn.hero));
    expect(Object.keys(homeLocaleEs.whatIDo)).toEqual(Object.keys(homeLocaleEn.whatIDo));
    expect(Object.keys(homeLocaleEs.casesOfStudy)).toEqual(Object.keys(homeLocaleEn.casesOfStudy));
    expect(Object.keys(homeLocaleEs.about)).toEqual(Object.keys(homeLocaleEn.about));
    expect(Object.keys(homeLocaleEs.bookACall)).toEqual(Object.keys(homeLocaleEn.bookACall));
  });

  it("should have matching key structure between ES and EN in experience locale", () => {
    expect(Object.keys(experienceLocaleEs.hero)).toEqual(Object.keys(experienceLocaleEn.hero));
    expect(Object.keys(experienceLocaleEs.trajectory)).toEqual(Object.keys(experienceLocaleEn.trajectory));
    expect(Object.keys(experienceLocaleEs.aspirations)).toEqual(Object.keys(experienceLocaleEn.aspirations));
  });

  it("should provide default text in Spanish for home and experience", () => {
    expect(homeLocaleEs.hero.role).toBe("Desarrollador Full-Stack");
    expect(experienceLocaleEs.hero.carouselTitle).toBe("Galería Visual");
    expect(experienceLocaleEs.hero.noImageAvailable).toBe("NO IMAGE AVAILABLE");
  });
});

