#!/usr/bin/env python3
"""인스타 장기 토큰 자동 갱신(2026-12-27, 사용자 요청 — 12/20 토큰 만료로 일주일 게시가 멈춘 뒤).

Instagram API with Instagram Login 장기 토큰(60일)을 refresh_access_token 으로 늘리고,
새 값을 GitHub Secret IG_ACCESS_TOKEN 에 다시 저장한다. 토큰은 출력·기록하지 않는다.

환경 변수: IG_ACCESS_TOKEN · SECRETS_PAT(이 저장소 Secrets 쓰기 권한 fine-grained PAT) · GITHUB_REPOSITORY
제약(메타): 발급 후 24시간이 지났고 아직 만료되지 않은 토큰만 갱신된다. 이미 만료된 토큰은 사람이 다시 발급해야 한다.
"""
import json, os, subprocess, sys, urllib.error, urllib.parse, urllib.request

token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
pat = os.environ.get("SECRETS_PAT", "").strip()
repo = os.environ.get("GITHUB_REPOSITORY", "")
if not token:
    sys.exit("::error::IG_ACCESS_TOKEN Secret 이 비어 있습니다")
if not pat:
    sys.exit("::error::Secret 쓰기용 PAT(IG_SECRETS_PAT 또는 KAKAO_SECRETS_PAT)가 없습니다")

url = "https://graph.instagram.com/refresh_access_token?" + urllib.parse.urlencode(
    {"grant_type": "ig_refresh_token", "access_token": token})
try:
    with urllib.request.urlopen(url, timeout=30) as r:
        res = json.load(r)
except urllib.error.HTTPError as e:
    body = e.read().decode(errors="replace").replace(token, "***")
    sys.exit(f"::error::토큰 갱신 실패 HTTP {e.code}: {body[:400]} — 만료됐으면 메타 앱에서 다시 발급해 Secret 에 넣으세요")

new = (res.get("access_token") or "").strip()
if not new:
    sys.exit("::error::갱신 응답에 access_token 이 없습니다")
print(f"::add-mask::{new}")
days = int(res.get("expires_in", 0)) // 86400

p = subprocess.run(["gh", "secret", "set", "IG_ACCESS_TOKEN", "--repo", repo],
                   input=new, text=True, capture_output=True, env={**os.environ, "GH_TOKEN": pat})
if p.returncode != 0:
    sys.exit(f"::error::새 토큰을 Secret 에 저장하지 못했습니다(PAT 권한·만료 확인): {p.stderr.strip()[:300]}")
print(f"IG_ACCESS_TOKEN 갱신·저장 완료 — 남은 기간 약 {days}일")
