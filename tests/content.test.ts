import assert from "node:assert/strict";
import test from "node:test";
import { archive, filterArchive } from "../content/archive";
import { evidenceUrl, projects } from "../content/projects";

test("flagships have unique routes, archive entries and pinned evidence", () => {
  assert.equal(new Set(projects.map(project => project.slug)).size, 6);
  assert.equal(new Set(archive.map(project => project.repo)).size, archive.length);
  for (const project of projects) {
    assert.match(evidenceUrl(project), /\/blob\/[0-9a-f]{7,40}\/README\.md$/);
    assert.ok(archive.some(entry => entry.slug === project.slug));
  }
});

test("search combines role and case-insensitive keywords", () => {
  assert.deepEqual(filterArchive("  FAIRLab reservations ", "Distributed Systems").map(item => item.slug), ["fairlab"]);
  assert.deepEqual(filterArchive("fairlab", "ML Research"), []);
  assert.equal(filterArchive("", "").length, archive.length);
});
