# TCP and UDP Port Reference

Look up a port number, range or service name: which service, TCP or UDP, is it encrypted, and is it safe to expose to the internet, a DMZ or the internal network? 160+ enterprise ports with advice.

## Try it live

- [Türkçe](https://network.eretek.com/araclar/tcp-udp-port-referansi)
- [English](https://network.eretek.com/en/tools/tcp-udp-port-reference)
- [Deutsch](https://network.eretek.com/de/werkzeuge/tcp-udp-port-referenz)
- Demo on GitHub Pages: <https://eretek.github.io/tcp-udp-port-reference/>

![TCP and UDP Port Reference: the worked example in the English interface](docs/screenshot.png)

## What it does

Tells you which service a port belongs to and how risky it is to open it to the network zone you choose.

Whether you are writing a firewall rule, reading a scan result or reviewing a vendor's 'please open these ports' list, the first question is the same: what is this port, and should it be open here? The tool lists more than 160 TCP/UDP ports common in enterprise networks with service, category and encryption status.

What makes it different is the zone assessment: the same port can be critical on the internet, acceptable in a DMZ and normal on the LAN. You get a green / amber / red verdict and concrete advice for the zone you choose; actively exploited services such as RDP, SMB, Telnet, databases, the Docker API and IPMI are always red on the internet.

## Where it helps

Use it to assess firewall change requests, review vendor port lists, interpret vulnerability scan findings and document segmentation rules. To assess a whole scan output, use the Open Port Risk Analyzer.

## How to use it

1. Enter a port number (`3389`), a range (`20-25`), a port with protocol (`161/udp`) or a service name (`sql`, `ssh`, `modbus`).
2. Choose the protocol and the zone the port will be opened to: internet, DMZ or internal.
3. Press Run; download the result as CSV and attach it to the firewall change request.

### Fields

| Field | Description |
|---|---|
| Port, range or service name | E.g. 445, 8000-8100, 161/udp, rdp, mysql. |
| Protocol |  |
| Zone to open to | Source side: where will the traffic come from? |

## Example input

Press **Fill in example** in the tool to load this input.

| Input | Value |
|---|---|
| Port, range or service name | `3389` |
| Protocol | `TCP and UDP` |
| Zone to open to | `Internet` |

**Expected result:** 3389/TCP-UDP: RDP, remote administration. Internet-facing RDP is the most common initial access vector in ransomware incidents; the verdict is red. Advice: only via VPN or a management network, with MFA.

## Method and assumptions

Port data is compiled from the IANA Service Name and Transport Protocol Port Number Registry and common vendor defaults. Each service is mapped to one of 18 categories (web, email, VPN, remote admin, database, file sharing, OT and more).

The zone verdict follows the category, and ports that are actively exploited when internet-facing (RDP, SMB, Telnet, VNC, MSSQL, Redis, Elasticsearch, MongoDB, Memcached, Docker API, IPMI, TR-069, Cisco Smart Install, all frequent in CISA and vendor advisories) are always red. Cleartext protocols are flagged as well.

## Limits and common mistakes

- The list covers ports common in enterprise networks; applications can use any port. Only service detection (e.g. nmap -sV) shows what really runs on a port. The verdict is general guidance; weigh the business need and compensating controls.

## FAQ

### Which port belongs to which service?

Ports 0–1023 are well-known ports assigned by IANA to standard services (22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS). 1024–49151 are registered ports (1433 MSSQL, 3306 MySQL, 3389 RDP); 49152–65535 are dynamic/ephemeral ports used by client connections.

### What happens if port 3389 is open to the internet?

Internet-facing RDP is found by automated scans within minutes and hit by password-guessing attacks; it is one of the most common initial access methods in ransomware incidents. Put RDP behind a VPN or RD Gateway and use MFA and account lockout.

### Why should port 445 (SMB) be closed?

SMB is how worms like WannaCry and NotPetya spread. 445 and 137–139 must be closed at the internet edge; restricting client-to-client SMB internally also makes lateral movement harder.

### Does changing a port (e.g. SSH to 2222) improve security?

It only reduces automated scan noise; a targeted attacker finds the service by scanning all ports. Real protection is key-based authentication, MFA, source IP restrictions and up-to-date software.

### What is the difference between TCP and UDP ports?

TCP sets up a connection and guarantees delivery (web, email, SSH). UDP is connectionless and fast (DNS, NTP, SNMP, VoIP, VPN). The same number can mean different services on each protocol, so always specify the protocol in firewall rules.

### How do I check whether a port is open?

From outside: nmap -Pn -p 3389 . On Windows: Test-NetConnection  -Port 3389. Ports listening on the server itself: ss -tulpn (Linux) or netstat -ano (Windows). Paste the output into the Open Port Risk Analyzer.

## Related tools

- [Open Port Risk Analyzer](https://siberguvenlik.eretek.com/en/tools/open-port-risk-analyzer)
- [Firewall Rule Planner](https://siberguvenlik.eretek.com/en/tools/firewall-rule-planner)
- [All 109 Eretek IT tools](https://eretek.com/en/tools)

## Run it locally

The tool is plain HTML, CSS and JavaScript with no build step and no dependencies.

```bash
git clone https://github.com/eretek/tcp-udp-port-reference.git
cd tcp-udp-port-reference
node scripts/serve.js        # or: python3 -m http.server 8080
```

Open <http://127.0.0.1:8080/>. Add `?lang=tr` or `?lang=de` for Turkish or German; without it the page follows the browser language and falls back to English. You can also open `index.html` directly from disk.

Run the tests (Node.js 18 or later):

```bash
node test/run.js    # or: npm test
```

The tests run the tool's own fixtures and the worked examples in all three languages without a browser.

## How it works

All processing happens in your browser. The tool makes no network requests, uses no cookies or browser storage, and does not upload anything you paste.

No server-side component is needed. The version on the Eretek website renders the same page through a private WordPress plugin; that plugin only produces the page markup and is not part of this repository.

| Path | Purpose |
|---|---|
| `index.html` | Page shell |
| `src/app.js` | Builds the page in Turkish, English or German from `src/data.js` |
| `src/data.js` | Field definitions, examples and all texts in three languages |
| `src/core.js` | Shared runtime: validation, number formats, result rendering, CSV/ICS export |
| `src/tool.js` | The calculation or analysis for this tool |
| `docs/screenshot.png` | Screenshot used in this README |
| `src/lib/ports.js` | TCP/UDP port knowledge base and exposure verdicts |
| `src/tools.css`, `src/page.css` | Styles |
| `test/run.js`, `test/cases.json` | Headless tests |

## License and attribution

This tool is released under the [Eretek Website Attribution License](LICENSE). You may use, modify and redistribute it, including commercially. If you make it available on a website or web application, show a visible, clickable credit linking to https://eretek.com/ on every page where the tool is available, for example:

```html
<a href="https://eretek.com/">Powered by Eretek</a>
```

You may add `rel="nofollow"` to the link. Keep the copyright notice and license text in copies and redistributions.
