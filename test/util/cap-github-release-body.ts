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

import {describe, it} from 'mocha';
import {expect} from 'chai';
import {
  capGitHubReleaseBody,
  GITHUB_MAX_RELEASE_BODY_CHARS,
} from '../../src/util/cap-github-release-body';

describe('capGitHubReleaseBody', () => {
  it('returns undefined for undefined input', () => {
    expect(capGitHubReleaseBody(undefined)).to.equal(undefined);
  });

  it('returns short notes unchanged', () => {
    expect(capGitHubReleaseBody('hello')).to.equal('hello');
  });

  it('truncates notes that exceed the GitHub limit', () => {
    const long = 'x'.repeat(GITHUB_MAX_RELEASE_BODY_CHARS + 1);
    const capped = capGitHubReleaseBody(long);
    expect(capped).to.be.a('string');
    expect(capped!.length).to.be.at.most(GITHUB_MAX_RELEASE_BODY_CHARS);
    expect(capped).to.include('truncated for GitHub');
    expect(capped!.startsWith('x')).to.be.true;
  });
});