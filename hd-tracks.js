(() => {
  'use strict';

  /* ============================================================================
     KuriThomas 2 — HD Reimagined Classic Sodor 3D Tracks (thomas, percy, james,
     emily, toby). Each track is a long (~1,780–1,900 unit), multi-elevation
     closed-loop 3D circuit with procedural PBR/Canvas textures, animated GLSL
     water, instanced 60fps foliage/props, and iconic landmarks.
     ============================================================================ */

  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const texCache = new Map();

  function cachedTex(key, w, h, draw, repeatX = 1, repeatY = 1) {
    if (texCache.has(key)) return texCache.get(key);
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    draw(cv.getContext('2d'), w, h);
    const tx = new THREE.CanvasTexture(cv);
    tx.encoding = THREE.sRGBEncoding;
    if (repeatX !== 1 || repeatY !== 1) {
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
      tx.repeat.set(repeatX, repeatY);
    }
    texCache.set(key, tx);
    return tx;
  }

  function makeSkyTex(id, stops, sunPos, sunCol, cloudCol, stars = 0) {
    return cachedTex(`sky_${id}`, 1024, 512, (cx, w, h) => {
      const g = cx.createLinearGradient(0, 0, 0, h);
      stops.forEach(([p, c]) => g.addColorStop(p, c));
      cx.fillStyle = g; cx.fillRect(0, 0, w, h);
      if (stars > 0) {
        for (let i = 0; i < stars; i++) {
          cx.fillStyle = i % 3 ? '#ffffff' : '#ffe8a8';
          cx.globalAlpha = 0.35 + ((i * 37) % 65) / 100;
          cx.beginPath(); cx.arc((i * 197) % w, (i * 89) % (h * 0.48), i % 7 === 0 ? 1.8 : 1.0, 0, Math.PI * 2); cx.fill();
        }
        cx.globalAlpha = 1;
      }
      if (sunPos) {
        const sg = cx.createRadialGradient(sunPos[0], sunPos[1], 12, sunPos[0], sunPos[1], sunPos[2]);
        sg.addColorStop(0, sunCol[0]); sg.addColorStop(0.35, sunCol[1]); sg.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = sg; cx.fillRect(0, 0, w, h);
      }
      if (cloudCol) {
        cx.fillStyle = cloudCol;
        for (let i = 0; i < 22; i++) {
          const x = (i * 113 + 40) % w, y = 75 + ((i * 53) % 145), rw = 46 + (i % 5) * 18, rh = 14 + (i % 3) * 6;
          cx.beginPath(); cx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2); cx.fill();
          cx.beginPath(); cx.ellipse(x - rw * 0.42, y + 4, rw * 0.55, rh * 0.75, 0, 0, Math.PI * 2); cx.fill();
          cx.beginPath(); cx.ellipse(x + rw * 0.42, y + 3, rw * 0.58, rh * 0.78, 0, 0, Math.PI * 2); cx.fill();
        }
      }
    });
  }

  function makeBallastTex(id, base, speck1, speck2, edgeCol) {
    return cachedTex(`bal_${id}`, 256, 256, (cx, w, h) => {
      cx.fillStyle = base; cx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1600; i++) {
        cx.fillStyle = i % 2 ? speck1 : speck2;
        cx.globalAlpha = 0.25 + (i % 5) * 0.12;
        cx.fillRect((i * 73) % w, (i * 131) % h, 2 + (i % 3), 2 + ((i >> 1) % 3));
      }
      cx.globalAlpha = 1;
      cx.fillStyle = edgeCol;
      cx.fillRect(0, 0, 18, h); cx.fillRect(w - 18, 0, 18, h);
      cx.fillStyle = 'rgba(255,255,255,0.22)';
      cx.fillRect(18, 0, 4, h); cx.fillRect(w - 22, 0, 4, h);
    }, 1, 95);
  }

  function makeStoneTex(id, base, mortar, hi) {
    return cachedTex(`st_${id}`, 256, 256, (cx, w, h) => {
      cx.fillStyle = mortar; cx.fillRect(0, 0, w, h);
      const rows = 8, cols = 4, rh = h / rows, cw = w / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          cx.fillStyle = ((r + c) % 3 === 0) ? hi : base;
          cx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
        }
      }
    }, 2, 2);
  }

  function makeTerrainTex(id, speckleDark, speckleLight) {
    return cachedTex(`terr_${id}`, 256, 256, (cx, w, h) => {
      cx.fillStyle = '#d8d8d8'; cx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        cx.fillStyle = i % 2 ? speckleDark : speckleLight;
        cx.globalAlpha = 0.22 + (i % 4) * 0.08;
        cx.fillRect((i * 83) % w, (i * 149) % h, 2 + (i % 4), 2 + ((i >> 1) % 4));
      }
      cx.globalAlpha = 1;
    }, 36, 36);
  }

  function makeSandstoneTex() {
    return cachedTex('sandstone', 256, 256, (cx, w, h) => {
      const bands = ['#c9552d', '#df763e', '#a93f22', '#e8954c', '#b84928', '#d46834', '#97361e', '#e38742'];
      bands.forEach((col, i) => {
        cx.fillStyle = col; cx.fillRect(0, Math.floor(i * h / bands.length), w, Math.ceil(h / bands.length) + 2);
      });
      for (let i = 0; i < 420; i++) {
        cx.fillStyle = i % 2 ? 'rgba(255,220,170,0.16)' : 'rgba(65,18,8,0.16)';
        cx.fillRect((i * 59) % w, (i * 97) % h, 18 + (i % 24), 3);
      }
    }, 1, 1);
  }

  function makeWaterMaterial(timeUniform, deepHex, shallowHex, glintHex) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: timeUniform,
        uDeep: { value: new THREE.Color(deepHex) },
        uShallow: { value: new THREE.Color(shallowHex) },
        uGlint: { value: new THREE.Color(glintHex) }
      },
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; varying vec3 vWPos; void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.0); vWPos=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }`,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uDeep, uShallow, uGlint;
        varying vec2 vUv;
        varying vec3 vWPos;
        void main(){
          vec2 p = vWPos.xz * 0.042;
          float w1 = sin(p.x * 2.1 + uTime * 1.8 + sin(p.y * 1.4 - uTime * 1.1));
          float w2 = cos(p.y * 2.7 - uTime * 1.5 + sin(p.x * 1.9 + uTime * 1.3));
          float mixf = 0.5 + 0.5 * (w1 * 0.55 + w2 * 0.45);
          vec3 col = mix(uDeep, uShallow, mixf);
          float foam = smoothstep(0.76, 0.96, 0.5 + 0.5 * sin(p.x * 5.0 + p.y * 3.8 - uTime * 3.1));
          float sparkle = smoothstep(0.88, 0.99, 0.5 + 0.5 * sin(p.x * 9.5 - uTime * 4.2) * cos(p.y * 9.0 + uTime * 3.6));
          col = mix(col, uGlint, foam * 0.34 + sparkle * 0.55);
          gl_FragColor = vec4(col, 0.90);
        }
      `
    });
  }

  let chevronTexCache = null;
  function makeChevronRampTex() {
    if (chevronTexCache) return chevronTexCache;
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512;
    const cx = cv.getContext('2d');
    const bg = cx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, '#ff4d00'); bg.addColorStop(0.5, '#ff8800'); bg.addColorStop(1, '#e63900');
    cx.fillStyle = bg; cx.fillRect(0, 0, 256, 512);
    // Bold bright-yellow animated-style >>> launch chevrons pointing forward (+Z / top)
    cx.fillStyle = '#fff04d';
    for (let k = 0; k < 4; k++) {
      const y = 70 + k * 115;
      cx.beginPath();
      cx.moveTo(22, y + 60); cx.lineTo(128, y); cx.lineTo(234, y + 60);
      cx.lineTo(234, y + 96); cx.lineTo(128, y + 36); cx.lineTo(22, y + 96);
      cx.closePath(); cx.fill();
    }
    cx.fillStyle = '#ffffff';
    cx.fillRect(0, 0, 14, 512); cx.fillRect(242, 0, 14, 512);
    const tx = new THREE.CanvasTexture(cv); tx.encoding = THREE.sRGBEncoding;
    chevronTexCache = tx;
    return tx;
  }

  function makeCheckeredBanner(bgHex = '#172936') {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
    const cx = cv.getContext('2d');
    for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) {
      cx.fillStyle = (x + y) % 2 ? '#ffffff' : bgHex;
      cx.fillRect(x * 32, y * 32, 32, 32);
    }
    const tx = new THREE.CanvasTexture(cv); tx.encoding = THREE.sRGBEncoding; return tx;
  }

  function seeded(seedStr) {
    let n = [...seedStr].reduce((a, c) => a + c.charCodeAt(0) * 17, 913);
    return () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; };
  }

  /* Build twin-rail bed, side embankment hull, 4 steel rails, instanced sleepers,
     automatic bridge piers, open-air jump chasms with chevron launch pads, and finish arch */
  function buildRailwayRibbon(root, stations, N, cfg, mobileGPU, jumpZones = []) {
    const halfW = 5.6;
    const inGapSeg = i => jumpZones.some(j => i >= j.iTake && i < j.iLand);
    const inGapPt = f => { const idx = f * N; return jumpZones.some(j => idx > j.iTake + 0.5 && idx < j.iLand - 0.5); };
    const deckPos = [], deckUv = [], deckIdx = [];
    const hullPos = [], hullIdx = [];
    for (let i = 0; i <= N; i++) {
      const { p, up, right, t } = stations[i];
      const tl = p.clone().addScaledVector(right, -halfW).addScaledVector(up, -0.04);
      const tr = p.clone().addScaledVector(right,  halfW).addScaledVector(up, -0.04);
      const bl = p.clone().addScaledVector(right, -halfW * 1.18).addScaledVector(up, -1.65);
      const br = p.clone().addScaledVector(right,  halfW * 1.18).addScaledVector(up, -1.65);
      deckPos.push(tl.x, tl.y, tl.z, tr.x, tr.y, tr.z);
      deckUv.push(0, t, 1, t);
      hullPos.push(tl.x, tl.y, tl.z, bl.x, bl.y, bl.z, br.x, br.y, br.z, tr.x, tr.y, tr.z);
      if (i < N && !inGapSeg(i)) {
        const a = i * 2; deckIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        const h = i * 4;
        hullIdx.push(h, h + 1, h + 4, h + 1, h + 5, h + 4, h + 1, h + 2, h + 5, h + 2, h + 6, h + 5, h + 2, h + 3, h + 6, h + 3, h + 7, h + 6);
      }
    }
    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
    deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(deckUv, 2));
    deckGeo.setIndex(deckIdx); deckGeo.computeVertexNormals();
    const deckMat = new THREE.MeshStandardMaterial({ map: cfg.ballastTex, roughness: 0.88, metalness: 0.05, side: THREE.DoubleSide });
    const deckMesh = new THREE.Mesh(deckGeo, deckMat);
    deckMesh.receiveShadow = true;
    root.add(deckMesh);

    const hullGeo = new THREE.BufferGeometry();
    hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(hullPos, 3));
    hullGeo.setIndex(hullIdx); hullGeo.computeVertexNormals();
    root.add(new THREE.Mesh(hullGeo, new THREE.MeshStandardMaterial({ color: cfg.hullColor, roughness: 0.82, side: THREE.DoubleSide })));

    // 4 gleaming steel rails (cleanly broken across open-air jump chasms!)
    const railMat = new THREE.MeshStandardMaterial({ color: 0xe6eef4, metalness: 0.78, roughness: 0.22, side: THREE.DoubleSide });
    [-3.52, -1.68, 1.68, 3.52].forEach(off => {
      const rPos = [], rIdx = [];
      for (let i = 0; i <= N; i++) {
        const { p, up, right } = stations[i];
        const c = p.clone().addScaledVector(right, off).addScaledVector(up, 0.16);
        const l = c.clone().addScaledVector(right, -0.11), r = c.clone().addScaledVector(right, 0.11);
        rPos.push(l.x, l.y, l.z, r.x, r.y, r.z);
        if (i < N && !inGapSeg(i)) { const a = i * 2; rIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      const rg = new THREE.BufferGeometry();
      rg.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
      rg.setIndex(rIdx); rg.computeVertexNormals();
      root.add(new THREE.Mesh(rg, railMat));
    });

    // Instanced wooden/stone railway sleepers (excluding airborne jump gaps)
    const sleeperTarget = mobileGPU ? 150 : 230;
    const sleeperSts = [];
    for (let i = 0; i < sleeperTarget; i++) {
      const f = i / sleeperTarget;
      if (!inGapPt(f)) sleeperSts.push(stations[Math.floor(f * N)]);
    }
    if (sleeperSts.length) {
      const sleepers = new THREE.InstancedMesh(
        new THREE.BoxGeometry(9.6, 0.14, 0.42),
        new THREE.MeshStandardMaterial({ color: cfg.sleeperColor || 0x5c3a21, roughness: 0.9 }),
        sleeperSts.length
      );
      const instM = new THREE.Matrix4();
      sleeperSts.forEach((st, idx) => {
        instM.makeBasis(st.right, st.up, st.tan).setPosition(st.p.clone().addScaledVector(st.up, 0.06));
        sleepers.setMatrixAt(idx, instM);
      });
      root.add(sleepers);
    }

    // Automatic Bridge Piers whenever track rises above baseFloorY + 4 (excluding airborne jump gaps!)
    const pierStep = mobileGPU ? 10 : 7;
    const pierPts = [];
    for (let i = 0; i < N; i += pierStep) {
      if (inGapPt(i / N)) continue;
      const st = stations[i];
      if (st.p.y > cfg.baseFloorY + 4.5) pierPts.push(st);
    }
    if (pierPts.length) {
      const pierGeo = new THREE.BoxGeometry(cfg.pierW || 2.4, 1, cfg.pierD || 2.4);
      const pierMat = new THREE.MeshStandardMaterial({ color: cfg.pierColor, map: cfg.pierTex || null, roughness: 0.85 });
      const piers = new THREE.InstancedMesh(pierGeo, pierMat, pierPts.length * 2);
      const dummy = new THREE.Object3D();
      let pi = 0;
      pierPts.forEach(st => {
        const topY = st.p.y - 1.55, botY = cfg.baseFloorY - 4.0;
        const h = Math.max(1.5, topY - botY);
        const yaw = Math.atan2(st.tan.x, st.tan.z);
        [-4.1, 4.1].forEach(side => {
          const wp = st.p.clone().addScaledVector(st.right, side);
          dummy.position.set(wp.x, botY + h * 0.5, wp.z);
          dummy.rotation.set(0, yaw, 0);
          dummy.scale.set(1, h, 1);
          dummy.updateMatrix();
          piers.setMatrixAt(pi++, dummy.matrix);
        });
      });
      root.add(piers);
    }

    // Trackside Low Safety Railings on high sections (excluding airborne jump gaps!)
    const guardStep = mobileGPU ? 8 : 5;
    const guardPts = [];
    for (let i = 0; i < N; i += guardStep) {
      if (inGapPt(i / N)) continue;
      const st = stations[i];
      if (st.p.y > cfg.baseFloorY + 7.5) guardPts.push(st);
    }
    if (guardPts.length) {
      const postGeo = new THREE.BoxGeometry(0.32, 1.4, 0.32);
      const postMat = new THREE.MeshStandardMaterial({ color: cfg.guardColor || 0xd63c2f, roughness: 0.55 });
      const posts = new THREE.InstancedMesh(postGeo, postMat, guardPts.length * 2);
      const m = new THREE.Matrix4();
      let gi = 0;
      guardPts.forEach(st => {
        [-5.75, 5.75].forEach(side => {
          m.makeBasis(st.right, st.up, st.tan).setPosition(st.p.clone().addScaledVector(st.right, side).addScaledVector(st.up, 0.65));
          posts.setMatrixAt(gi++, m);
        });
      });
      root.add(posts);
    }

    // 3D Trestle Jump Ramp Abutments, End-Caps, Beacon Lights & Glowing >>> Chevron Launch Pads!
    if (jumpZones.length) {
      const capMat = new THREE.MeshStandardMaterial({ color: cfg.guardColor || 0xd63829, roughness: 0.48, metalness: 0.2 });
      const timberMat = new THREE.MeshStandardMaterial({ color: cfg.pierColor || 0x8c5530, map: cfg.pierTex || null, roughness: 0.85 });
      const chevMat = new THREE.MeshBasicMaterial({ map: makeChevronRampTex(), side: THREE.DoubleSide });
      const glowGold = new THREE.MeshBasicMaterial({ color: 0xffe033 });
      const basis = new THREE.Matrix4();
      jumpZones.forEach(jz => {
        const iTake = jz.iTake ?? Math.max(1, Math.min(N - 1, Math.round(jz.airStart * N)));
        const iLand = jz.iLand ?? Math.max(1, Math.min(N - 1, Math.round(jz.airEnd * N)));
        [[iTake, true], [iLand, false]].forEach(([idx, isTakeoff]) => {
          const st = stations[idx];
          // End-cap bumper sealing the cut embankment lip
          const cap = new THREE.Group();
          const beam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.85, 1.1), capMat);
          beam.position.set(0, -0.78, 0); cap.add(beam);
          [-5.8, 5.8].forEach(sx => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 2.5, 8), capMat);
            post.position.set(sx, 1.1, 0); cap.add(post);
            const orb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), glowGold);
            orb.position.set(sx, 2.5, 0); cap.add(orb);
          });
          cap.position.copy(st.p);
          cap.quaternion.setFromRotationMatrix(basis.makeBasis(st.right, st.up, st.tan));
          root.add(cap);
          // Sturdy vertical abutment support columns grounding the ramp lip!
          const topY = st.p.y - 1.2, botY = cfg.baseFloorY - 4.0, h = Math.max(2, topY - botY);
          const yaw = Math.atan2(st.tan.x, st.tan.z);
          [-4.2, 4.2].forEach(sx => {
            const wp = st.p.clone().addScaledVector(st.right, sx);
            const col = new THREE.Mesh(new THREE.BoxGeometry(3.1, h, 3.1), timberMat);
            col.position.set(wp.x, botY + h * 0.5, wp.z); col.rotation.y = yaw;
            root.add(col);
          });
          // Glowing >>> Chevron Launch Booster Pad flush on the launch ramp!
          if (isTakeoff) {
            const stPad = stations[Math.max(0, idx - 3)];
            const pad = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 13.5), chevMat);
            pad.rotation.x = -Math.PI / 2;
            const pg = new THREE.Group(); pg.add(pad);
            pg.position.copy(stPad.p).addScaledVector(stPad.up, 0.21);
            pg.quaternion.setFromRotationMatrix(basis.makeBasis(stPad.right, stPad.up, stPad.tan));
            root.add(pg);
          }
        });
      });
    }

    // Checkered Start / Finish Portal at station 0
    const s0 = stations[0];
    const fin = new THREE.Group();
    const pillarMat = new THREE.MeshStandardMaterial({ color: cfg.archColor || 0xd93829, roughness: 0.5 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xffe478, metalness: 0.3, roughness: 0.35 });
    [-6.3, 6.3].forEach(x => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.6, 1.1), pillarMat);
      col.position.set(x, 4.1, 0); fin.add(col);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.8, 4), trimMat);
      cap.position.set(x, 9.2, 0); cap.rotation.y = Math.PI / 4; fin.add(cap);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(14.0, 1.1, 1.2), pillarMat);
    beam.position.set(0, 8.3, 0); fin.add(beam);
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.45), new THREE.MeshBasicMaterial({ map: makeCheckeredBanner(cfg.bannerDark || '#172936'), side: THREE.DoubleSide }));
    ban.position.set(0, 6.9, 0.1); fin.add(ban);
    fin.position.copy(s0.p);
    fin.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(s0.right, s0.up, s0.tan));
    root.add(fin);
  }

  /* Helper: returns min XZ distance from (x,z) to any station so scenery NEVER clips tracks */
  function minTrackDistXZ(x, z, stations) {
    let best = 1e9;
    for (let i = 0; i < stations.length; i += 4) {
      const p = stations[i].p;
      const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z);
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  }

  /* Add puffy white 3D clouds high in the sky */
  function addClouds(root, rnd, count, yMin, yMax, tint = 0xffffff, span = 620) {
    const cloudMat = new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.68 });
    const gGeo = new THREE.SphereGeometry(1, 10, 8);
    const total = count * 4;
    const mesh = new THREE.InstancedMesh(gGeo, cloudMat, total);
    const dummy = new THREE.Object3D();
    let k = 0;
    for (let i = 0; i < count; i++) {
      const cx = (rnd() - 0.5) * span + 110, cy = yMin + 28 + rnd() * (yMax - yMin), cz = (rnd() - 0.5) * span;
      const s = 9 + rnd() * 12;
      [[0, 0, 0, 1.3, 0.52, 0.85], [-1.05, -0.1, 0.1, 0.95, 0.42, 0.72], [1.05, -0.12, -0.1, 0.98, 0.44, 0.75], [0.2, 0.25, 0.2, 0.85, 0.48, 0.7]].forEach(([ox, oy, oz, sx, sy, sz]) => {
        dummy.position.set(cx + ox * s, cy + oy * s, cz + oz * s);
        dummy.scale.set(sx * s, sy * s, sz * s);
        dummy.rotation.set(0, rnd() * 3, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(k++, dummy.matrix);
      });
    }
    root.add(mesh);
  }

  /* Add colorful bobbing 3D Hot-Air Balloons */
  function addBalloons(root, spots) {
    const cols = [0xff4b6e, 0xffb824, 0x2ec4ff, 0x3bd671, 0xb266ff, 0xff6b35];
    spots.forEach(([x, y, z, sc], i) => {
      const g = new THREE.Group();
      const env = new THREE.Mesh(new THREE.SphereGeometry(6.5, 16, 12), new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.45 }));
      env.scale.set(1, 1.22, 1); env.position.y = 8; g.add(env);
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.65, 8, 22), new THREE.MeshStandardMaterial({ color: 0xfff5c0, roughness: 0.4 }));
      stripe.rotation.x = Math.PI / 2; stripe.position.y = 8.2; g.add(stripe);
      const basket = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.0, 2.4), new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.9 }));
      basket.position.y = -2.2; g.add(basket);
      g.position.set(x, y, z); g.scale.setScalar(sc || 1);
      g.userData.bob = { baseY: y, amp: 2.6, speed: 0.75 + (i % 3) * 0.22, phase: i * 1.3 };
      g.userData.cosmicSpin = 0.14 * (i % 2 ? 1 : -1);
      root.add(g);
    });
  }

  /* Shared deterministic terrain elevation function (so trees & hills align perfectly!) */
  function evalTerrainHeight(x, z, stations, cfg) {
    const d = minTrackDistXZ(x, z, stations);
    const hill = Math.sin(x * 0.011) * Math.cos(z * 0.011) * cfg.hillAmp
               + Math.sin(x * 0.023 + 1.4) * Math.sin(z * 0.019) * (cfg.hillAmp * 0.42);
    const mask = clamp((d - 18) / 34, 0, 1);
    if (cfg.riverMask && cfg.riverMask(x, z)) return cfg.baseY - 12;
    return cfg.baseY + Math.max(0, hill + cfg.hillOffset) * mask;
  }

  /* Add a sculpted terrain plane with lush linear-sRGB vertex colors & textured detail */
  function addSculptedTerrain(root, stations, cfg) {
    const size = 960, segs = 68;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cLow = new THREE.Color(cfg.lowCol), cMid = new THREE.Color(cfg.midCol), cHi = new THREE.Color(cfg.hiCol), tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + (cfg.cx || 110);
      const z = pos.getZ(i) + (cfg.cz || 0);
      pos.setX(i, x); pos.setZ(i, z);
      const h = evalTerrainHeight(x, z, stations, cfg);
      pos.setY(i, h);
      const t = clamp((h - cfg.baseY) / Math.max(1, cfg.hillAmp * 1.2), 0, 1);
      tmp.copy(t < 0.5 ? cLow.clone().lerp(cMid, t * 2) : cMid.clone().lerp(cHi, (t - 0.5) * 2)).convertSRGBToLinear();
      cols[i * 3] = tmp.r; cols[i * 3 + 1] = tmp.g; cols[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const tTex = makeTerrainTex(cfg.texId || 'grass', cfg.speckDark || '#7a8a70', cfg.speckLight || '#ffffff');
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: tTex, roughness: 0.96, metalness: 0.0 }));
    mesh.receiveShadow = true;
    root.add(mesh);
    return (x, z) => evalTerrainHeight(x, z, stations, cfg);
  }

  /* Add instanced lush pine & round trees with strict clearance & exact hill grounding */
  function addInstancedForest(root, stations, rnd, count, cfg) {
    const spots = [];
    for (let tries = 0; tries < count * 8 && spots.length < count; tries++) {
      const x = (cfg.cx || 110) + (rnd() - 0.5) * (cfg.span || 620);
      const z = (cfg.cz || 0) + (rnd() - 0.5) * (cfg.span || 620);
      const d = minTrackDistXZ(x, z, stations);
      if (d < 14 || d > 190) continue;
      if (cfg.exclude && cfg.exclude(x, z)) continue;
      spots.push([x, cfg.groundY(x, z), z, 0.85 + rnd() * 1.15, rnd()]);
    }
    if (!spots.length) return;
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.38, 0.58, 3.4, 6), new THREE.MeshStandardMaterial({ color: 0x5c371a, roughness: 0.95 }), spots.length);
    const crownGeo = cfg.round ? new THREE.DodecahedronGeometry(2.6, 1) : new THREE.ConeGeometry(2.5, 6.8, 7);
    const crown = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }), spots.length);
    const dummy = new THREE.Object3D();
    const pal = cfg.colors.map(h => new THREE.Color(h).convertSRGBToLinear());
    spots.forEach(([x, y, z, s, rv], i) => {
      dummy.position.set(x, y + 1.5 * s, z); dummy.scale.setScalar(s); dummy.rotation.set(0, rv * 6.28, 0); dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, y + (cfg.round ? 4.3 : 5.3) * s, z); dummy.scale.set(s, s * (cfg.round ? 0.95 : 1.1), s); dummy.updateMatrix();
      crown.setMatrixAt(i, dummy.matrix);
      crown.setColorAt(i, pal[i % pal.length]);
    });
    root.add(trunk, crown);
  }

  /* Add a themed tunnel or archway spanning cleanly over the track at station frac */
  function addTrackArch(root, centerRoute, frac, opts) {
    const p = centerRoute.getPointAt(frac), tan = centerRoute.getTangentAt(frac), up = centerRoute.getUpAt(frac);
    const right = new THREE.Vector3().crossVectors(up, tan).normalize();
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: opts.color, map: opts.tex || null, roughness: opts.rough ?? 0.78, metalness: opts.metal ?? 0.08 });
    const depth = opts.depth || 4.0, r = opts.radius || 7.6, tube = opts.tube || 1.2;
    if (opts.tunnel) {
      // Multi-ring arched tunnel shell arching cleanly over +Y along track Z
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, depth, 18, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: opts.color, map: opts.tex || null, roughness: 0.85, side: THREE.DoubleSide }));
      cyl.rotation.x = -Math.PI / 2;
      cyl.position.y = 0.8;
      g.add(cyl);
      [-depth * 0.49, depth * 0.49].forEach(z => {
        const portal = new THREE.Mesh(new THREE.TorusGeometry(r, tube * 0.7, 10, 22, Math.PI), mat);
        portal.position.set(0, 0.8, z); g.add(portal);
      });
      if (opts.crystals) {
        const cCols = [0x38e5ff, 0xff59d6, 0xffe033, 0xa855f7];
        for (let k = 0; k < 12; k++) {
          const ang = 0.25 + (k % 5) * 0.62, side = k % 2 ? 1 : -1;
          const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), new THREE.MeshBasicMaterial({ color: cCols[k % cCols.length] }));
          cr.position.set(Math.cos(ang) * (r - 0.8) * side, 1.1 + Math.sin(ang) * (r - 0.8), -depth * 0.4 + k * (depth * 0.075));
          g.add(cr);
        }
      }
    } else if (opts.suspension) {
      // Giant Golden-Gate Red Suspension Tower straddling the bridge
      [-6.8, 6.8].forEach(x => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.5, 30, 1.8), mat);
        leg.position.set(x, 11, 0); g.add(leg);
        const top = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.4, 2.2), new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.4 }));
        top.position.set(x, 26.2, 0); g.add(top);
      });
      [11.5, 19.5, 25.0].forEach(y => {
        const cross = new THREE.Mesh(new THREE.BoxGeometry(14.6, 1.25, 1.3), mat);
        cross.position.set(0, y, 0); g.add(cross);
      });
      // Diagonal suspension cables sweeping fore & aft
      const cableMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
      [-6.8, 6.8].forEach(x => {
        [-1, 1].forEach(dir => {
          const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 36, 6), cableMat);
          cab.position.set(x, 14, dir * 13); cab.rotation.x = dir * 0.72; g.add(cab);
        });
      });
    } else if (opts.truss) {
      // Steel truss railway bridge frame
      [-6.2, 6.2].forEach(x => {
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, depth), mat);
        top.position.set(x, 8.2, 0); g.add(top);
        for (let z = -depth * 0.45; z <= depth * 0.46; z += depth * 0.3) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.4, 0.55), mat);
          post.position.set(x, 4.0, z); g.add(post);
        }
      });
      for (let z = -depth * 0.45; z <= depth * 0.46; z += depth * 0.3) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.65, 0.65), mat);
        beam.position.set(0, 8.2, z); g.add(beam);
      }
    } else if (opts.castleGate) {
      // Medieval stone gatehouse with twin turrets & waving flags
      [-7.4, 7.4].forEach(x => {
        const tur = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 15, 10), mat);
        tur.position.set(x, 7.2, 0); g.add(tur);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.2, 10), new THREE.MeshStandardMaterial({ color: opts.roofColor || 0x1d5fd1, roughness: 0.45 }));
        roof.position.set(x, 17.2, 0); g.add(roof);
        const flag = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 0.12), new THREE.MeshBasicMaterial({ color: 0xffcc29 }));
        flag.position.set(x + 1.1, 20.1, 0); g.add(flag);
      });
      const wall = new THREE.Mesh(new THREE.BoxGeometry(15.2, 3.6, 3.4), mat);
      wall.position.set(0, 9.8, 0); g.add(wall);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.9, 8, 20, Math.PI), mat);
      arch.position.set(0, 1.2, 0); g.add(arch);
    } else {
      // Natural canyon rock arch
      const arch = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 22, Math.PI), mat);
      arch.scale.set(1.15, 1.35, 2.2); arch.position.set(0, 0.5, 0); g.add(arch);
    }
    g.position.copy(p);
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, tan));
    root.add(g);
  }

  /* Build a classic rotating Dutch Windmill */
  function makeWindmill(x, y, z, scale = 1, rotY = 0) {
    const g = new THREE.Group();
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.4, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf6eedb, roughness: 0.8 }));
    tower.position.y = 7; g.add(tower);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.6, 10), new THREE.MeshStandardMaterial({ color: 0xc9382b, roughness: 0.65 }));
    roof.position.y = 15.6; g.add(roof);
    const hub = new THREE.Group(); hub.position.set(0, 12.6, 2.4);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xffe49c, roughness: 0.65 });
    const sparMat = new THREE.MeshStandardMaterial({ color: 0x6b3e1e, roughness: 0.8 });
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 8.2, 0.25), sparMat);
      spar.position.y = 4.1; arm.add(spar);
      const sail = new THREE.Mesh(new THREE.BoxGeometry(1.75, 6.2, 0.1), bladeMat);
      sail.position.set(0.85, 4.8, 0.08); arm.add(sail);
      hub.add(arm);
    }
    hub.userData.spinZ = 0.85;
    g.add(hub);
    g.position.set(x, y, z); g.rotation.y = rotY; g.scale.setScalar(scale);
    return g;
  }

  /* Build a cozy Sodor Barn / Station Cottage */
  function makeCottage(x, y, z, wallCol, roofCol, scale = 1, rotY = 0) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(8.5, 5.2, 6.2), new THREE.MeshStandardMaterial({ color: wallCol, roughness: 0.82 }));
    body.position.y = 2.6; g.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(6.8, 4.2, 4), new THREE.MeshStandardMaterial({ color: roofCol, roughness: 0.7 }));
    roof.position.y = 7.2; roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, 0.86); g.add(roof);
    const winMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
    [-2.2, 2.2].forEach(wx => {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.5), winMat);
      w.position.set(wx, 3.0, 3.16); g.add(w);
    });
    g.position.set(x, y, z); g.rotation.y = rotY; g.scale.setScalar(scale);
    return g;
  }

  /* Build a Striped Coastal Lighthouse with spinning golden beacon */
  function makeLighthouse(x, y, z, scale = 1) {
    const g = new THREE.Group();
    const bands = [0xf5f5f5, 0xd93025, 0xf5f5f5, 0xd93025, 0xf5f5f5];
    bands.forEach((col, i) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(2.6 - i * 0.22, 2.85 - i * 0.22, 4.2, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }));
      b.position.y = 2.1 + i * 4.2; g.add(b);
    });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.6, 10), new THREE.MeshBasicMaterial({ color: 0xfff39c }));
    lamp.position.y = 22.2; g.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.8, 10), new THREE.MeshStandardMaterial({ color: 0xd93025, roughness: 0.5 }));
    cap.position.y = 24.8; g.add(cap);
    const beamG = new THREE.Group(); beamG.position.y = 22.2;
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff2a6, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    [-1, 1].forEach(dir => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(5.5, 36, 10, 1, true), beamMat);
      cone.rotation.z = dir * Math.PI / 2; cone.position.x = dir * 18; beamG.add(cone);
    });
    beamG.userData.cosmicSpin = 0.85;
    g.add(beamG);
    g.position.set(x, y, z); g.scale.setScalar(scale);
    return g;
  }

  /* Build an animated Sailboat or Cargo Ship */
  function makeBoat(x, y, z, cargo = false, hullCol = 0xc9382b, scale = 1, rotY = 0, phase = 0) {
    const g = new THREE.Group();
    if (cargo) {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(11, 5.2, 34), new THREE.MeshStandardMaterial({ color: hullCol, roughness: 0.65 }));
      hull.position.y = 1.8; g.add(hull);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(9.5, 8.5, 7.5), new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.55 }));
      bridge.position.set(0, 8.0, -10.5); g.add(bridge);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 5.5, 10), new THREE.MeshStandardMaterial({ color: 0xffb703, roughness: 0.5 }));
      stack.position.set(0, 13.5, -11.5); g.add(stack);
      const cCols = [0xe63946, 0x2a9d8f, 0x457b9d, 0xf4a261];
      for (let k = 0; k < 6; k++) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 6.2), new THREE.MeshStandardMaterial({ color: cCols[k % 4], roughness: 0.6 }));
        box.position.set((k % 2 ? 2.4 : -2.4), 6.0, 2 + Math.floor(k / 2) * 7.2 - 5); g.add(box);
      }
    } else {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 11.5), new THREE.MeshStandardMaterial({ color: hullCol, roughness: 0.6 }));
      hull.position.y = 0.8; g.add(hull);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 12.5, 6), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
      mast.position.y = 7.2; g.add(mast);
      const sail = new THREE.Mesh(new THREE.ConeGeometry(4.2, 10.2, 3), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, side: THREE.DoubleSide }));
      sail.position.set(0, 7.4, 1.2); sail.scale.set(0.25, 1, 1); g.add(sail);
    }
    g.position.set(x, y, z); g.rotation.y = rotY; g.scale.setScalar(scale);
    g.userData.bob = { baseY: y, amp: cargo ? 0.55 : 0.9, speed: cargo ? 0.9 : 1.5, phase };
    return g;
  }

  /* Build a Cranky-style Harbor Gantry Crane */
  function makeHarborCrane(x, y, z, col = 0x3b8c6e, scale = 1, rotY = 0) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.25 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.2, 6.5), new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.8 }));
    base.position.y = 1.1; g.add(base);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 26, 2.6), mat);
    tower.position.y = 14; g.add(tower);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(4.8, 4.2, 5.2), new THREE.MeshStandardMaterial({ color: 0xf4b400, roughness: 0.45 }));
    cab.position.set(0, 26.8, 0.5); g.add(cab);
    const boom = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 24), mat);
    boom.position.set(0, 31.5, 9.5); boom.rotation.x = -0.38; g.add(boom);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 14, 6), new THREE.MeshBasicMaterial({ color: 0x1f2937 }));
    cable.position.set(0, 28.5, 19.5); g.add(cable);
    const hook = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.0, 2.6), new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.5 }));
    hook.position.set(0, 21.2, 19.5); g.add(hook);
    g.position.set(x, y, z); g.rotation.y = rotY; g.scale.setScalar(scale);
    return g;
  }

  /* Build a Grand Multi-Turret Storybook Castle */
  function makeStorybookCastle(x, y, z, scale = 1) {
    const g = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ map: makeStoneTex('castle', '#d6cfc2', '#9b9182', '#e8e2d5'), roughness: 0.85 });
    const roofBlue = new THREE.MeshStandardMaterial({ color: 0x1e5bd8, roughness: 0.42 });
    const roofRed = new THREE.MeshStandardMaterial({ color: 0xd9303e, roughness: 0.45 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xffd13b, metalness: 0.5, roughness: 0.28 });

    const keep = new THREE.Mesh(new THREE.BoxGeometry(36, 26, 32), stone);
    keep.position.y = 13; g.add(keep);
    const centerKeep = new THREE.Mesh(new THREE.CylinderGeometry(10, 11.5, 42, 12), stone);
    centerKeep.position.y = 21; g.add(centerKeep);
    const centerRoof = new THREE.Mesh(new THREE.ConeGeometry(12.2, 22, 12), roofBlue);
    centerRoof.position.y = 52; g.add(centerRoof);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 8, 6), gold);
    spire.position.y = 64; g.add(spire);
    const banner = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.4, 0.2), new THREE.MeshBasicMaterial({ color: 0xffcc29 }));
    banner.position.set(3.2, 66.5, 0); g.add(banner);

    [[-18, -16, 30, roofBlue], [18, -16, 34, roofRed], [-18, 16, 32, roofRed], [18, 16, 28, roofBlue]].forEach(([tx, tz, th, rMat]) => {
      const tur = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 5.4, th, 10), stone);
      tur.position.set(tx, th * 0.5, tz); g.add(tur);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(6.2, 14, 10), rMat);
      rf.position.set(tx, th + 7, tz); g.add(rf);
      const fl = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.5, 0.16), new THREE.MeshBasicMaterial({ color: 0xffe033 }));
      fl.position.set(tx + 1.9, th + 14.5, tz); g.add(fl);
    });
    g.position.set(x, y, z); g.scale.setScalar(scale);
    return g;
  }

  /* Shared spline builder with sculpted open-air Sky Jumps & Cinemachine Dolly Camera tracks! */
  function buildBaseCourse(ctrlArr, N, PolylineRoute, jumpSpecs = []) {
    const ctrl = ctrlArr.map(p => new THREE.Vector3(p[0] * 1.12, p[1], p[2] * 1.12));
    const curve = new THREE.CatmullRomCurve3(ctrl, true, 'centripetal', 0.5);
    const spaced = curve.getSpacedPoints(N);
    // Sculpt smooth C1 raised-cosine parabolic jump arches onto the spline!
    jumpSpecs.forEach(js => {
      const h = js.height || 24;
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        if (u > js.autoStart && u < js.autoEnd) {
          const s = (u - js.autoStart) / (js.autoEnd - js.autoStart);
          spaced[i].y += h * 0.5 * (1 - Math.cos(Math.PI * 2 * s));
        }
      }
    });
    const centerRoute = new PolylineRoute(spaced.map(p => [p.x, p.y, p.z]), []);
    const idxToArc = u => {
      const s = clamp(u, 0, 1) * N, i0 = Math.min(N - 1, Math.floor(s)), f = s - i0;
      const l0 = centerRoute.lengths[Math.min(i0, centerRoute.lengths.length - 1)];
      const l1 = centerRoute.lengths[Math.min(i0 + 1, centerRoute.lengths.length - 1)];
      return (l0 + (l1 - l0) * f) / centerRoute.length;
    };
    const jumpZones = jumpSpecs.map(js => {
      const iAuto0 = Math.max(1, Math.min(N - 4, Math.round(idxToArc(js.autoStart) * N)));
      const iTake  = Math.max(iAuto0 + 1, Math.min(N - 3, Math.round(idxToArc(js.airStart) * N)));
      const iLand  = Math.max(iTake + 2,  Math.min(N - 2, Math.round(idxToArc(js.airEnd) * N)));
      const iAuto1 = Math.max(iLand + 1,  Math.min(N - 1, Math.round(idxToArc(js.autoEnd) * N)));
      return {
        id: js.id, iAuto0, iTake, iLand, iAuto1,
        autoStart: Number((iAuto0 / N).toFixed(4)),
        airStart:  Number((iTake / N).toFixed(4)),
        airEnd:    Number((iLand / N).toFixed(4)),
        autoEnd:   Number((iAuto1 / N).toFixed(4)),
        timeScale: js.timeScale || 0.35
      };
    });
    const lane1 = [], lane2 = [], stations = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = centerRoute.getPointAt(t), tan = centerRoute.getTangentAt(t), up = centerRoute.getUpAt(t);
      const right = new THREE.Vector3().crossVectors(up, tan).normalize();
      stations.push({ p, tan, up, right, t });
      const p1 = p.clone().addScaledVector(right, -2.6), p2 = p.clone().addScaledVector(right, 2.6);
      lane1.push([p1.x, p1.y, p1.z]); lane2.push([p2.x, p2.y, p2.z]);
    }
    // Build open-sky Cinemachine Dolly Camera tracks for both lanes (exact per-lane arc fractions + local curve framing!)
    const worldUp = new THREE.Vector3(0, 1, 0);
    const ptArr = v => [Number(v.x.toFixed(2)), Number(v.y.toFixed(2)), Number(v.z.toFixed(2))];
    const localFrame = (idx, sideSign) => {
      const t = stations[idx].tan;
      const fwd = new THREE.Vector3(t.x, 0, t.z);
      if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, 1); else fwd.normalize();
      const side = new THREE.Vector3().crossVectors(worldUp, fwd).normalize().multiplyScalar(sideSign);
      return { p: stations[idx].p, fwd, side };
    };
    const makeUnityJumps = (lanePts, sideSign) => {
      const laneRoute = new PolylineRoute(lanePts, []);
      const laneFrac = idx => Number((laneRoute.lengths[Math.min(idx, laneRoute.lengths.length - 1)] / laneRoute.length).toFixed(4));
      return jumpZones.map(jz => {
        const iMid = Math.round((jz.iTake + jz.iLand) * 0.5);
        const fTake = localFrame(jz.iTake, sideSign);
        const fMid  = localFrame(iMid, sideSign);
        const fLand = localFrame(jz.iLand, sideSign);
        const fExit = localFrame(jz.iAuto1, sideSign);
        const autoStart = laneFrac(jz.iAuto0), airStart = laneFrac(jz.iTake);
        const airEnd = laneFrac(jz.iLand), autoEnd = laneFrac(jz.iAuto1);
        const jumpDolly = [
          ptArr(fTake.p.clone().addScaledVector(fTake.side, 21).addScaledVector(fTake.fwd, -6).addScaledVector(worldUp, 6.4)),
          ptArr(fMid.p.clone().addScaledVector(fMid.side, 25).addScaledVector(worldUp, 6.8)),
          ptArr(fLand.p.clone().addScaledVector(fLand.side, 21).addScaledVector(fLand.fwd, 7).addScaledVector(worldUp, 6.4))
        ];
        const landDolly = [
          ptArr(fLand.p.clone().addScaledVector(fLand.side, 17).addScaledVector(fLand.fwd, 4).addScaledVector(worldUp, 6.5)),
          ptArr(fExit.p.clone().addScaledVector(fExit.side, 12).addScaledVector(fExit.fwd, -4).addScaledVector(worldUp, 6.5))
        ];
        return {
          id: jz.id,
          autoStart, autoEnd, airStart, airEnd, sparkStart: airEnd,
          trickWindows: [[Number((airStart + 0.002).toFixed(4)), Number((airEnd - 0.006).toFixed(4))]],
          timeScale: jz.timeScale,
          airLen: Number(((airEnd - airStart) * laneRoute.length).toFixed(1)),
          camSegments: [
            { start: airStart, end: airEnd,  dolly: jumpDolly },
            { start: airEnd,   end: autoEnd, dolly: landDolly }
          ]
        };
      });
    };
    return {
      root: new THREE.Group(), stations, centerRoute, lane1, lane2, jumpZones,
      unityJumps1: makeUnityJumps(lane1, -1), unityJumps2: makeUnityJumps(lane2, 1)
    };
  }

  /* ============================================================================
     5 UNIQUE HD CLASSIC SODOR TRACK BUILDERS
     ============================================================================ */

  function buildThomas(view, PolylineRoute) {
    // Sodor Countryside HD (~1,780 units): emerald rolling hills, turquoise river viaducts, windmills & village
    const ctrlClean = [
      [0, 2, 0], [0, 2, 92], [28, 11, 188], [112, 26, 252],
      [218, 22, 240], [302, 8, 168], [324, 4, 62], [278, 14, -38],
      [308, 28, -142], [244, 22, -242], [134, 8, -270], [24, 18, -230],
      [-68, 24, -158], [-82, 10, -86], [-26, 4, -54]
    ];
    const N = 500;
    const { root, stations, centerRoute, lane1, lane2, jumpZones, unityJumps1, unityJumps2 } = buildBaseCourse(ctrlClean, N, PolylineRoute, [
      { id: 'th_jump1', autoStart: 0.33, airStart: 0.354, airEnd: 0.396, autoEnd: 0.42, height: 23, timeScale: 0.35 },
      { id: 'th_jump2', autoStart: 0.55, airStart: 0.574, airEnd: 0.616, autoEnd: 0.64, height: 24, timeScale: 0.35 }
    ]);
    const rnd = seeded('thomas-hd');
    const stoneTex = makeStoneTex('sodor_brick', '#b5563b', '#7d3a27', '#cc6b4b');

    buildRailwayRibbon(root, stations, N, {
      ballastTex: makeBallastTex('thomas', '#8a7a68', '#685b4c', '#b3a390', '#507c36'),
      hullColor: 0x5c4738, sleeperColor: 0x54361f,
      baseFloorY: -1.5, pierColor: 0xb5563b, pierTex: stoneTex, pierW: 2.8, pierD: 2.8,
      guardColor: 0xc93b2b, archColor: 0x1680d4, bannerDark: '#123a63'
    }, view.mobileGPU, jumpZones);

    // Sculpted lush emerald countryside with a river channel running through x ≈ 115..165
    const thomasY = addSculptedTerrain(root, stations, {
      cx: 115, cz: -10, baseY: -2.0, hillAmp: 34, hillOffset: 8,
      lowCol: 0x267a29, midCol: 0x3da135, hiCol: 0x65ba3d,
      texId: 'grass', speckDark: '#5d7a52', speckLight: '#eef7dd',
      riverMask: (x, z) => Math.abs(x - (130 + Math.sin(z * 0.008) * 38)) < 36
    });

    // Sparkling animated turquoise river plane
    const water = new THREE.Mesh(new THREE.PlaneGeometry(920, 920), makeWaterMaterial(view.rainbowTimeUniform, 0x117ca8, 0x35c9e0, 0xe8fdff));
    water.rotation.x = -Math.PI / 2; water.position.set(115, -4.5, -10); root.add(water);

    // Brick railway tunnel on the western hillside + village viaduct arches
    addTrackArch(root, centerRoute, 0.78, { tunnel: true, color: 0xb5563b, tex: stoneTex, depth: 36, radius: 7.4, tube: 1.3 });
    addTrackArch(root, centerRoute, 0.22, { truss: true, color: 0xc9382b, depth: 32 });

    // Rotating Dutch Windmills on scenic hilltops
    [
      [118, 12, 80, 1.35, 0.4], [218, 14, -72, 1.45, -0.8],
      [-145, 16, 45, 1.5, 0.9], [20, 10, -110, 1.25, -0.3]
    ].forEach(([x, y, z, s, ry]) => root.add(makeWindmill(x, y, z, s, ry)));

    // Cozy Sodor red barns & cottages
    [
      [58, -1.5, 125, 0xc9382b, 0x5c3622, 1.3, 0.5],
      [195, -1.5, 145, 0xf5e6c4, 0xc9382b, 1.2, -0.4],
      [225, -1.5, 55, 0xf2d06b, 0x2b6cb0, 1.15, 1.1],
      [65, -1.5, -155, 0xc9382b, 0x472d1c, 1.35, -0.7],
      [-32, -1.5, 65, 0xf8eed4, 0x2f855a, 1.2, 0.3]
    ].forEach(([x, y, z, wc, rc, s, ry]) => root.add(makeCottage(x, y, z, wc, rc, s, ry)));

    addInstancedForest(root, stations, rnd, view.mobileGPU ? 140 : 220, {
      cx: 115, cz: -10, span: 640, round: true,
      colors: [0x1f7a2c, 0x2f9434, 0x4ca832, 0x186125, 0xe8b52c],
      groundY: thomasY,
      exclude: (x, z) => Math.abs(x - (130 + Math.sin(z * 0.008) * 38)) < 44
    });
    addBalloons(root, [[120, 56, 35, 1.2], [260, 62, 110, 1.05], [35, 52, -165, 1.15]]);
    addClouds(root, rnd, view.mobileGPU ? 12 : 20, 88, 138, 0xffffff, 680);

    const sky = makeSkyTex('thomas', [[0, '#2b95e8'], [0.48, '#7ad0f8'], [0.78, '#d4f2ff'], [1, '#e8f7e6']], [780, 105, 175], ['#fffbe0', 'rgba(255,244,170,0.45)'], 'rgba(255,255,255,0.72)');
    return { root, manifest: { lane1, lane2, loopRanges1: [], loopRanges2: [], unityJumps1, unityJumps2, speedScale: 2.25 }, skybox: sky };
  }

  function buildPercy(view, PolylineRoute) {
    // The Big Bridge HD (~1,850 units): soaring red suspension bridges over sparkling ocean bay, lighthouses & sailboats
    const ctrlClean = [
      [0, 6, 0], [0, 8, 95], [22, 26, 200], [105, 36, 265],
      [215, 28, 255], [308, 12, 185], [340, 8, 75], [295, 22, -32],
      [318, 34, -148], [248, 24, -245], [135, 10, -268], [28, 24, -225],
      [-65, 30, -148], [-80, 14, -84], [-28, 8, -54]
    ];
    const N = 500;
    const { root, stations, centerRoute, lane1, lane2, jumpZones, unityJumps1, unityJumps2 } = buildBaseCourse(ctrlClean, N, PolylineRoute, [
      { id: 'pc_jump1', autoStart: 0.34, airStart: 0.364, airEnd: 0.406, autoEnd: 0.43, height: 24, timeScale: 0.35 },
      { id: 'pc_jump2', autoStart: 0.66, airStart: 0.684, airEnd: 0.726, autoEnd: 0.75, height: 25, timeScale: 0.34 }
    ]);
    const rnd = seeded('percy-hd');
    const concTex = makeStoneTex('bridge_conc', '#cfd8e0', '#96a5b3', '#e2e9ef');

    buildRailwayRibbon(root, stations, N, {
      ballastTex: makeBallastTex('percy', '#7e8994', '#5c6670', '#a9b4bf', '#d93829'),
      hullColor: 0x3b4856, sleeperColor: 0x4b3524,
      baseFloorY: -4.0, pierColor: 0xcfd8e0, pierTex: concTex, pierW: 3.2, pierD: 3.2,
      guardColor: 0xe63946, archColor: 0x28a745, bannerDark: '#0f3d21'
    }, view.mobileGPU, jumpZones);

    // Sparkling turquoise ocean bay spanning the entire horizon
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), makeWaterMaterial(view.rainbowTimeUniform, 0x0b5ea8, 0x22b5e6, 0xf0fdff));
    ocean.rotation.x = -Math.PI / 2; ocean.position.set(115, -3.5, 0); root.add(ocean);

    // Rocky green coastal islands scattered around the bay (outside track clearance!)
    [
      [125, -4, 40, 48, 16], [205, -4, -95, 38, 14], [-195, -4, 65, 42, 18],
      [458, -4, 125, 44, 15], [115, -4, 405, 50, 20], [165, -4, -415, 52, 22]
    ].forEach(([ix, iy, iz, ir, ih]) => {
      const rock = new THREE.Mesh(new THREE.ConeGeometry(ir, ih * 1.4, 12), new THREE.MeshStandardMaterial({ color: 0x6b7780, roughness: 0.92 }));
      rock.position.set(ix, iy + ih * 0.4, iz); root.add(rock);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(ir * 0.72, 12, 8), new THREE.MeshStandardMaterial({ color: 0x3f9c47, roughness: 0.9 }));
      cap.scale.set(1, 0.36, 1); cap.position.set(ix, iy + ih * 0.75, iz); root.add(cap);
    });

    // Colossal Golden-Gate Suspension Towers & Steel Truss Bridge sections!
    [0.14, 0.25, 0.56, 0.80].forEach(f => addTrackArch(root, centerRoute, f, { suspension: true, color: 0xd93025, rough: 0.42, metal: 0.35 }));
    [0.195, 0.61].forEach(f => addTrackArch(root, centerRoute, f, { truss: true, color: 0xf0a500, depth: 42, rough: 0.45, metal: 0.45 }));

    // 2 Tall Striped Coastal Lighthouses with spinning golden beacons!
    root.add(makeLighthouse(125, 11, 40, 1.35));
    root.add(makeLighthouse(205, 9, -95, 1.25));

    // Animated Sailboats & Steam Ferry gliding on the bay
    [
      [60, -3.2, 120, false, 0xe63946, 1.35, 0.7, 0.2],
      [185, -3.2, 155, false, 0x2a9d8f, 1.25, -0.5, 1.4],
      [225, -3.2, 15, false, 0xffb703, 1.3, 1.2, 2.3],
      [70, -3.2, -135, false, 0x457b9d, 1.4, -0.9, 3.1],
      [15, -3.2, 15, true, 0xd62828, 0.9, 0.4, 0.8],
      [265, -3.2, -55, false, 0x8338ec, 1.2, 2.1, 4.0]
    ].forEach(([x, y, z, cargo, col, s, ry, ph]) => root.add(makeBoat(x, y, z, cargo, col, s, ry, ph)));

    addBalloons(root, [[125, 62, 145, 1.2], [260, 58, -110, 1.1], [-20, 55, -180, 1.15]]);
    addClouds(root, rnd, view.mobileGPU ? 14 : 22, 92, 145, 0xffffff, 720);

    const sky = makeSkyTex('percy', [[0, '#187de0'], [0.46, '#58c0fa'], [0.76, '#c4eeff'], [1, '#e8f9ff']], [250, 115, 185], ['#fffde8', 'rgba(255,246,185,0.45)'], 'rgba(255,255,255,0.78)');
    return { root, manifest: { lane1, lane2, loopRanges1: [], loopRanges2: [], unityJumps1, unityJumps2, speedScale: 2.25 }, skybox: sky };
  }

  function buildJames(view, PolylineRoute) {
    // Brendam Docks HD (~1,830 units): golden sunset harbor, Cranky cranes, cargo ships, shipping containers & brick warehouses
    const ctrlClean = [
      [0, 4, 0], [0, 4, 96], [35, 14, 195], [125, 24, 248],
      [230, 18, 228], [308, 6, 150], [326, 4, 48], [280, 16, -45],
      [295, 24, -155], [220, 18, -245], [115, 6, -262], [15, 14, -215],
      [-72, 22, -138], [-82, 10, -78], [-26, 5, -50]
    ];
    const N = 500;
    const { root, stations, centerRoute, lane1, lane2, jumpZones, unityJumps1, unityJumps2 } = buildBaseCourse(ctrlClean, N, PolylineRoute, [
      { id: 'jm_jump1', autoStart: 0.44, airStart: 0.464, airEnd: 0.506, autoEnd: 0.53, height: 24, timeScale: 0.35 },
      { id: 'jm_jump2', autoStart: 0.68, airStart: 0.704, airEnd: 0.746, autoEnd: 0.77, height: 24, timeScale: 0.35 }
    ]);
    const rnd = seeded('james-hd');
    const brickTex = makeStoneTex('dock_brick', '#9c4330', '#5e291d', '#b8543d');
    const dockTex = makeStoneTex('dock_stone', '#7b8085', '#55595e', '#92979d');

    buildRailwayRibbon(root, stations, N, {
      ballastTex: makeBallastTex('james', '#6e6a65', '#504c48', '#96918b', '#f0a500'),
      hullColor: 0x454952, sleeperColor: 0x4a321f,
      baseFloorY: -2.0, pierColor: 0x7b8085, pierTex: dockTex, pierW: 3.0, pierD: 3.0,
      guardColor: 0xf4a261, archColor: 0xe63946, bannerDark: '#2b1824'
    }, view.mobileGPU, jumpZones);

    // Golden sunset harbor water
    const water = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), makeWaterMaterial(view.rainbowTimeUniform, 0x1e3f6e, 0xd97d48, 0xffe8a3));
    water.rotation.x = -Math.PI / 2; water.position.set(115, -2.5, 0); root.add(water);

    // Concrete port piers & quay decks sitting cleanly below the harbor rails
    [
      [118, -1.6, 55, 115, 3.2, 85],
      [215, -1.6, -85, 85, 3.2, 90],
      [10, -1.6, -110, 95, 3.2, 75]
    ].forEach(([px, py, pz, w, h, d]) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: dockTex, roughness: 0.88 }));
      pier.position.set(px, py, pz); root.add(pier);
    });

    // Brick Warehouse Tunnel + Industrial Steel Port Gantries
    addTrackArch(root, centerRoute, 0.34, { tunnel: true, color: 0x9c4330, tex: brickTex, depth: 34, radius: 7.5, tube: 1.25 });
    [0.14, 0.62, 0.82].forEach(f => addTrackArch(root, centerRoute, f, { truss: true, color: 0xd63829, depth: 34, rough: 0.5, metal: 0.4 }));

    // 6 Towering Cranky-style Harbor Cranes
    [
      [85, 0, 50, 0x3b8c6e, 1.35, 0.8], [150, 0, 75, 0x2b7a78, 1.25, -1.1],
      [210, 0, -55, 0xe09f3e, 1.4, 2.2], [235, 0, -115, 0x3b8c6e, 1.25, 0.3],
      [15, 0, -90, 0xc9382b, 1.3, -0.5], [-145, 0, 45, 0x3b8c6e, 1.4, 1.2]
    ].forEach(([x, y, z, col, s, ry]) => root.add(makeHarborCrane(x, y, z, col, s, ry)));

    // 4 Moored Cargo Ships & Harbor Lighthouse
    [
      [165, -2.0, 150, true, 0xb8292f, 1.15, 0.35, 0.2],
      [448, -2.0, 105, true, 0x1f4e79, 1.25, -0.2, 1.4],
      [150, -2.0, -175, true, 0x2b6e57, 1.1, 1.4, 2.5],
      [-175, -2.0, -185, true, 0xc95524, 1.2, 0.9, 3.3]
    ].forEach(([x, y, z, cargo, col, s, ry, ph]) => root.add(makeBoat(x, y, z, cargo, col, s, ry, ph)));
    root.add(makeLighthouse(448, -2, -145, 1.4));

    // Red-brick harbor warehouses
    [
      [115, 0, 28, 0x9c4330, 0x3d4852, 2.2, 0.0],
      [215, 0, -90, 0xa84b36, 0x2e3a46, 1.9, 1.57],
      [5, 0, -118, 0x8f3c2b, 0x3a4652, 1.8, 0.4]
    ].forEach(([x, y, z, wc, rc, s, ry]) => root.add(makeCottage(x, y, z, wc, rc, s, ry)));

    // Instanced Colorful Stacked Shipping Containers on the piers!
    const contCols = [0xe63946, 0x2a9d8f, 0x2563eb, 0xf59e0b, 0x7c3aed, 0xea580c];
    const cSpots = [];
    for (let i = 0; i < 65; i++) {
      const px = [115, 215, 10][i % 3] + (rnd() - 0.5) * 76;
      const pz = [55, -85, -110][i % 3] + (rnd() - 0.5) * 58;
      if (minTrackDistXZ(px, pz, stations) < 13) continue;
      const lvl = i % 3;
      cSpots.push([px, 1.6 + lvl * 3.1, pz, (i % 2) * Math.PI / 2, i % contCols.length]);
    }
    if (cSpots.length) {
      const cm = new THREE.InstancedMesh(new THREE.BoxGeometry(8.2, 3.0, 3.4), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 }), cSpots.length);
      const dummy = new THREE.Object3D();
      cSpots.forEach(([x, y, z, ry, ci], idx) => {
        dummy.position.set(x, y, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        cm.setMatrixAt(idx, dummy.matrix); cm.setColorAt(idx, new THREE.Color(contCols[ci]).convertSRGBToLinear());
      });
      root.add(cm);
    }

    addClouds(root, rnd, view.mobileGPU ? 12 : 18, 92, 145, 0xffd1b3, 720);
    const sky = makeSkyTex('james', [[0, '#2c255e'], [0.35, '#8a3e6b'], [0.64, '#eb6b48'], [0.85, '#ffbe5c'], [1, '#ffe49e']], [720, 295, 220], ['#fff7cc', 'rgba(255,165,70,0.52)'], 'rgba(255,195,150,0.55)', 90);
    return { root, manifest: { lane1, lane2, loopRanges1: [], loopRanges2: [], unityJumps1, unityJumps2, speedScale: 2.25 }, skybox: sky };
  }

  function buildEmily(view, PolylineRoute) {
    // The Canyon HD (~1,860 units): red-orange sandstone mesas, giant natural rock arches, crystal cave tunnel & twilight hot-air balloons
    const ctrlClean = [
      [0, 6, 0], [0, 8, 96], [32, 22, 198], [122, 38, 258],
      [230, 32, 240], [312, 14, 165], [334, 8, 55], [284, 24, -42],
      [304, 42, -155], [232, 30, -252], [122, 12, -268], [18, 26, -220],
      [-74, 34, -142], [-84, 14, -80], [-28, 8, -52]
    ];
    const N = 510;
    const { root, stations, centerRoute, lane1, lane2, jumpZones, unityJumps1, unityJumps2 } = buildBaseCourse(ctrlClean, N, PolylineRoute, [
      { id: 'em_jump1', autoStart: 0.21, airStart: 0.234, airEnd: 0.276, autoEnd: 0.30, height: 25, timeScale: 0.34 },
      { id: 'em_jump2', autoStart: 0.64, airStart: 0.664, airEnd: 0.706, autoEnd: 0.73, height: 25, timeScale: 0.34 }
    ]);
    const rnd = seeded('emily-hd');
    const sandTex = makeSandstoneTex();

    buildRailwayRibbon(root, stations, N, {
      ballastTex: makeBallastTex('emily', '#9e5c3e', '#783f26', '#c98462', '#d97706'),
      hullColor: 0x6e3a24, sleeperColor: 0x5c341d,
      baseFloorY: -3.0, pierColor: 0x7c4828, pierW: 2.4, pierD: 2.4,
      guardColor: 0xd97706, archColor: 0x9b30c4, bannerDark: '#2b1140'
    }, view.mobileGPU, jumpZones);

    // Sculpted terracotta desert floor & red canyon rims
    const emilyY = addSculptedTerrain(root, stations, {
      cx: 115, cz: -5, baseY: -3.5, hillAmp: 46, hillOffset: 10,
      lowCol: 0x9e3f20, midCol: 0xc25b2d, hiCol: 0xde8242,
      texId: 'desert', speckDark: '#804124', speckLight: '#f5cfa8',
      riverMask: (x, z) => Math.abs(z - (Math.sin(x * 0.01) * 45)) < 28
    });

    // Turquoise canyon river cutting through the gorge
    const river = new THREE.Mesh(new THREE.PlaneGeometry(960, 960), makeWaterMaterial(view.rainbowTimeUniform, 0x0d597a, 0x24b4c7, 0xffdf9e));
    river.rotation.x = -Math.PI / 2; river.position.set(115, -5.8, -5); root.add(river);

    // 3 Colossal Natural Red-Sandstone Rock Arches + Sparkling Crystal Mine Tunnel!
    [0.14, 0.56, 0.80].forEach(f => addTrackArch(root, centerRoute, f, { color: 0xd46334, tex: sandTex, radius: 9.2, tube: 2.2, rough: 0.92 }));
    addTrackArch(root, centerRoute, 0.36, { tunnel: true, crystals: true, color: 0x6e3826, tex: sandTex, depth: 40, radius: 7.6, tube: 1.5 });

    // Giant Stratified Monument-Valley Mesas & Buttes around the horizon & center!
    const mesaMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.9 });
    [
      [115, -4, 45, 34, 62], [215, -4, -95, 28, 54], [-205, -4, 45, 42, 78],
      [472, -4, 110, 46, 86], [125, -4, 415, 52, 92], [165, -4, -415, 48, 84],
      [-195, -4, -245, 38, 68], [468, -4, -235, 44, 76]
    ].forEach(([mx, my, mz, mr, mh]) => {
      const mesa = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.68, mr, mh, 9), mesaMat);
      mesa.position.set(mx, my + mh * 0.5, mz); root.add(mesa);
    });

    // Instanced Saguaro Cacti & desert rock spires
    const cacti = [];
    for (let t = 0; t < 700 && cacti.length < (view.mobileGPU ? 110 : 170); t++) {
      const x = 115 + (rnd() - 0.5) * 620, z = -5 + (rnd() - 0.5) * 620;
      const d = minTrackDistXZ(x, z, stations);
      if (d < 14 || d > 185 || Math.abs(z - Math.sin(x * 0.01) * 45) < 34) continue;
      cacti.push([x, emilyY(x, z), z, 0.8 + rnd() * 1.1]);
    }
    if (cacti.length) {
      const cMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55, 0.72, 6.2, 7), new THREE.MeshStandardMaterial({ color: 0x2e8540, roughness: 0.85 }), cacti.length);
      const dummy = new THREE.Object3D();
      cacti.forEach(([x, y, z, s], i) => {
        dummy.position.set(x, y + 3.0 * s, z); dummy.scale.setScalar(s); dummy.rotation.set(0, i, 0); dummy.updateMatrix();
        cMesh.setMatrixAt(i, dummy.matrix);
      });
      root.add(cMesh);
    }

    // 5 Glowing Twilight Hot-Air Balloons drifting above the mesas
    addBalloons(root, [
      [115, 76, 45, 1.3], [245, 68, 120, 1.15], [40, 64, -155, 1.2],
      [-55, 70, 85, 1.1], [270, 74, -105, 1.25]
    ]);
    addClouds(root, rnd, view.mobileGPU ? 10 : 16, 102, 152, 0xf2b5d4, 720);

    const sky = makeSkyTex('emily', [[0, '#14123b'], [0.32, '#4a246b'], [0.62, '#c84b52'], [0.84, '#f59a4c'], [1, '#ffd98c']], [290, 265, 210], ['#fff5c4', 'rgba(255,145,70,0.48)'], 'rgba(245,175,180,0.48)', 220);
    return { root, manifest: { lane1, lane2, loopRanges1: [], loopRanges2: [], unityJumps1, unityJumps2, speedScale: 2.25 }, skybox: sky };
  }

  function buildToby(view, PolylineRoute) {
    // Castle Run HD (~1,880 units): grand fairy-tale multi-turret castle, Gothic gatehouses, sparkling moat & autumn-emerald forest
    const ctrlClean = [
      [0, 4, 0], [0, 6, 98], [32, 18, 202], [125, 34, 262],
      [234, 28, 245], [316, 12, 168], [338, 6, 56], [286, 22, -42],
      [308, 42, -158], [234, 32, -256], [120, 10, -272], [16, 24, -222],
      [-76, 32, -144], [-84, 12, -82], [-28, 6, -52]
    ];
    const N = 510;
    const { root, stations, centerRoute, lane1, lane2, jumpZones, unityJumps1, unityJumps2 } = buildBaseCourse(ctrlClean, N, PolylineRoute, [
      { id: 'tb_jump1', autoStart: 0.22, airStart: 0.244, airEnd: 0.286, autoEnd: 0.31, height: 24, timeScale: 0.35 },
      { id: 'tb_jump2', autoStart: 0.64, airStart: 0.664, airEnd: 0.706, autoEnd: 0.73, height: 25, timeScale: 0.34 }
    ]);
    const rnd = seeded('toby-hd');
    const stoneTex = makeStoneTex('castle_wall', '#cfc6b8', '#8c8376', '#e3dcd0');

    buildRailwayRibbon(root, stations, N, {
      ballastTex: makeBallastTex('toby', '#7f786d', '#5c554c', '#aba396', '#d4a024'),
      hullColor: 0x5c554d, sleeperColor: 0x543822,
      baseFloorY: -2.0, pierColor: 0xcfc6b8, pierTex: stoneTex, pierW: 3.0, pierD: 3.0,
      guardColor: 0x1e5bd8, archColor: 0xd99116, bannerDark: '#1b2845'
    }, view.mobileGPU, jumpZones);

    // Sculpted emerald highland hills with circular moat around the central storybook castle!
    const tobyY = addSculptedTerrain(root, stations, {
      cx: 118, cz: -5, baseY: -2.2, hillAmp: 36, hillOffset: 8,
      lowCol: 0x22692b, midCol: 0x358c38, hiCol: 0xb87b22,
      texId: 'highland', speckDark: '#4d6e4a', speckLight: '#edf5d5',
      riverMask: (x, z) => { const r = Math.hypot(x - 118, z - 25); return r > 56 && r < 86; }
    });

    // Sparkling blue castle moat water
    const moat = new THREE.Mesh(new THREE.PlaneGeometry(920, 920), makeWaterMaterial(view.rainbowTimeUniform, 0x1266a8, 0x3bc2e8, 0xf2fdff));
    moat.rotation.x = -Math.PI / 2; moat.position.set(118, -4.6, -5); root.add(moat);

    // Colossal Multi-Turret Storybook Castle rising from the central hill!
    const castleBase = new THREE.Mesh(new THREE.CylinderGeometry(48, 56, 16, 14), new THREE.MeshStandardMaterial({ color: 0x458c3b, roughness: 0.92 }));
    castleBase.position.set(118, 4, 25); root.add(castleBase);
    root.add(makeStorybookCastle(118, 12, 25, 1.38));

    // Secondary Highland Watchtower Castle on the north ridge
    root.add(makeStorybookCastle(215, 2, -110, 0.72));

    // 3 Grand Medieval Stone Gatehouses spanning right over the rails!
    [0.16, 0.56, 0.80].forEach((f, idx) => addTrackArch(root, centerRoute, f, {
      castleGate: true, color: 0xd6cfc2, tex: stoneTex, roofColor: idx % 2 ? 0xd9303e : 0x1e5bd8
    }));
    addTrackArch(root, centerRoute, 0.36, { tunnel: true, color: 0xbfb6a6, tex: stoneTex, depth: 32, radius: 7.5, tube: 1.3 });

    // Medieval striped festival pavilions near the village outskirts
    [
      [48, -1.8, 132, 0xf5ecd6, 0xd9303e, 1.25, 0.6],
      [212, -1.8, 138, 0xf5ecd6, 0x1e5bd8, 1.2, -0.5],
      [35, -1.8, -145, 0xf5ecd6, 0xd99116, 1.25, -0.8]
    ].forEach(([x, y, z, wc, rc, s, ry]) => root.add(makeCottage(x, y, z, wc, rc, s, ry)));

    // Vibrant Autumn-Gold, Crimson & Emerald Highland Pine Forest
    addInstancedForest(root, stations, rnd, view.mobileGPU ? 150 : 230, {
      cx: 118, cz: -5, span: 650, round: false,
      colors: [0x185c2b, 0x287836, 0xd48a17, 0xc93c1e, 0x1e6b3d, 0xe8a51a],
      groundY: tobyY,
      exclude: (x, z) => Math.hypot(x - 118, z - 25) < 92
    });

    addBalloons(root, [[118, 96, 25, 1.25], [248, 66, 95, 1.1], [28, 62, -162, 1.15]]);
    addClouds(root, rnd, view.mobileGPU ? 12 : 20, 96, 148, 0xffffff, 700);

    const sky = makeSkyTex('toby', [[0, '#2279db'], [0.45, '#68b9f7'], [0.76, '#cdeeff'], [1, '#f4f0dc']], [820, 110, 180], ['#fffbe0', 'rgba(255,238,160,0.45)'], 'rgba(255,255,255,0.75)');
    return { root, manifest: { lane1, lane2, loopRanges1: [], loopRanges2: [], unityJumps1, unityJumps2, speedScale: 2.25 }, skybox: sky };
  }

  const BUILDERS = {
    thomas: buildThomas,
    percy: buildPercy,
    james: buildJames,
    emily: buildEmily,
    toby: buildToby
  };

  window.KURI_HD_TRACKS = {
    has: id => Boolean(BUILDERS[id]),
    build(view, id, PolylineRoute) {
      const fn = BUILDERS[id];
      if (!fn) return null;
      const res = fn(view, PolylineRoute);
      const bar = document.querySelector('#gameLoading .original-loading-bar i');
      if (bar) { bar.style.animation = 'none'; bar.style.width = '100%'; }
      return res;
    }
  };
})();
