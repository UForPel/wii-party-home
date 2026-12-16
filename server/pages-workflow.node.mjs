import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const workflow = await readFile(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8');

test('Pages build validates pull requests and deploys main pushes', () => {
  assert.match(workflow, /push:\s*\n\s+branches: \[main\]/);
  assert.match(workflow, /pull_request:\s*\n\s+branches: \[main\]/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(
    workflow,
    /if: github\.ref == 'refs\/heads\/main' && \(github\.event_name == 'push' \|\| github\.event_name == 'workflow_dispatch'\)/,
  );
  assert.match(workflow, /pages-status:/);
  assert.match(workflow, /enabled: \$\{\{ steps\.check\.outputs\.enabled \}\}/);
  assert.match(workflow, /gh api repos\/\$GITHUB_REPOSITORY --jq \.has_pages/);
  assert.match(workflow, /needs: \[build, pages-status\]/);
  assert.match(workflow, /&& needs\.pages-status\.outputs\.enabled == 'true'/);
  assert.match(workflow, /pages: write/);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /uses: actions\/upload-pages-artifact@v5/);
  assert.match(workflow, /uses: actions\/deploy-pages@v5/);
});

test('pull requests build the artifact but cannot deploy', () => {
  assert.doesNotMatch(
    workflow,
    /if: .*pull_request/,
  );
});
