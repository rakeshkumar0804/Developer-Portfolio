import { test } from "node:test";
import assert from "node:assert/strict";
import {
  certificationsData,
  personalInfo,
  primarySystems,
  secondaryDeployments,
  skillsData,
} from "../src/data/portfolioData.js";

test("primary systems have unique ids and system codes", () => {
  const ids = primarySystems.map((s) => s.id);
  const codes = primarySystems.map((s) => s.sysId);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(codes).size, codes.length);
});

test("every showcased project links out over https with a stack listed", () => {
  for (const project of [...primarySystems, ...secondaryDeployments]) {
    assert.match(project.githubUrl, /^https:\/\/github\.com\//, project.id);
    assert.match(project.liveUrl, /^https:\/\//, project.id);
    const stack = project.stack ?? project.tech;
    assert.ok(Array.isArray(stack) && stack.length > 0, project.id);
    assert.ok(project.title.trim().length > 0, project.id);
  }
});

test("skill categories are unique and never empty", () => {
  const categories = skillsData.map((s) => s.category);
  assert.equal(new Set(categories).size, categories.length);
  for (const group of skillsData) {
    assert.ok(group.skills.length > 0, group.category);
  }
});

test("certifications have unique ids and https links", () => {
  const ids = certificationsData.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const cert of certificationsData) {
    assert.match(cert.link, /^https:\/\//, cert.title);
  }
});

test("personal info contact links agree with each other", () => {
  assert.ok(personalInfo.gmailComposeUrl.includes(personalInfo.email));
  assert.ok(personalInfo.github.endsWith(`/${personalInfo.githubUsername}`));
  assert.match(personalInfo.resumeUrl, /^\/.+\.pdf$/);
});
