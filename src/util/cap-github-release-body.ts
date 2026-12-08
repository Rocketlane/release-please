// Copyright 2022 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * GitHub rejects release bodies longer than 125,000 characters.
 * @see https://docs.github.com/rest/releases/releases#create-a-release
 */
export const GITHUB_MAX_RELEASE_BODY_CHARS = 125_000;

const TRUNCATION_FOOTER =
  '\n\n---\n' +
  '_Release notes truncated for GitHub’s 125,000 character limit. ' +
  'See CHANGELOG.md in the repository for the full history._';

/**
 * Cap release notes so `repos.createRelease` succeeds when overflow
 * release-notes.md (from large release PRs) exceeds GitHub’s limit.
 */
export function capGitHubReleaseBody(
  notes: string | undefined,
  maxChars: number = GITHUB_MAX_RELEASE_BODY_CHARS
): string | undefined {
  if (notes === undefined) {
    return undefined;
  }
  if (notes.length <= maxChars) {
    return notes;
  }
  const contentBudget = Math.max(0, maxChars - TRUNCATION_FOOTER.length);
  return notes.slice(0, contentBudget) + TRUNCATION_FOOTER;
}