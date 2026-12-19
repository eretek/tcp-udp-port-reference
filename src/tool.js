/*! Eretek IT Admin Tools #105 — TCP and UDP Port Reference */
ERT.def('105', {
	run: function (v, c) {
		var P = ERT.ports, q = String(v.q || '').trim(), zone = v.zone || 'internet', proto = v.proto === 'tcp' || v.proto === 'udp' ? v.proto : null, list = [], msgs = [], kv = [];
		var m = /^(\d{1,5})(?:\s*[-–]\s*(\d{1,5}))?(?:\s*\/\s*(tcp|udp))?$/i.exec(q);
		if (m) {
			var a = +m[1], b = m[2] ? +m[2] : a; if (m[3]) { proto = m[3].toLowerCase(); }
			if (a > 65535 || b > 65535) { throw c.fe('q', 'max'); }
			if (b < a) { throw c.fe('q', 'order'); }
			if (b - a > 10000) { throw c.fe('q', 'span'); }
			for (var p = a; p <= b; p++) { list = list.concat(P.find(p, proto)); }
			if (a === b) {
				kv.push([c.t('k_port'), a], [c.t('k_range'), c.t('r_' + P.range(a))]);
				if (!list.length) { msgs.push(['info', c.t('unknown', { p: a, r: c.t('r_' + P.range(a)) })]); }
			}
		} else {
			if (q.length < 2) { throw c.fe('q', 'short'); }
			list = P.search(q);
			if (proto) { var pp = proto === 'udp' ? 'u' : 't'; list = list.filter(function (x) { return x.proto.indexOf(pp) !== -1; }); }
			if (!list.length) { msgs.push(['warn', c.t('none', { q: q })]); }
		}
		var rows = [], cls = [], res = [], cnt = { ok: 0, warn: 0, err: 0 };
		list.forEach(function (e) {
			var vd = P.verdict(e, zone); cnt[vd]++;
			rows.push([e.port, P.protoLabel(e.proto), e.name, P.cat(e.cat, c.lang), c.t('v_' + vd), (e.clear ? c.t('clear') + ' ' : '') + P.adv(e.cat, c.lang)]);
			cls.push(vd); res.push([e.port, e.cat, vd]);
		});
		if (list.length) {
			msgs.unshift([cnt.err ? 'err' : (cnt.warn ? 'warn' : 'ok'), c.t('sum', { n: list.length, z: c.t('z_' + zone), e: cnt.err, w: cnt.warn })]);
			if (list.length === 1) { var e = list[0]; kv.push([c.t('k_svc'), e.name], [c.t('k_proto'), P.protoLabel(e.proto)], [c.t('k_cat'), P.cat(e.cat, c.lang)], [c.t('k_enc'), e.clear ? c.t('enc_no') : c.t('enc_yes')], [c.t('k_v'), c.t('v_' + P.verdict(e, zone))]); }
		}
		msgs.push(['info', c.t('note')]);
		var cols = [c.t('c_port'), c.t('c_proto'), c.t('c_svc'), c.t('c_cat'), c.t('c_v', { z: c.t('z_' + zone) }), c.t('c_note')];
		return { big: list.length === 1 ? list[0].port + '/' + P.protoLabel(list[0].proto) + ' · ' + list[0].name : c.t('big', { n: list.length }), kv: kv, msgs: msgs,
			tables: rows.length ? [{ cols: cols, rows: rows, cls: cls }] : [], x: rows.length ? { csv: { name: 'ports', cols: cols, rows: rows } } : {}, v: { n: list.length, r: res } };
	}
});
