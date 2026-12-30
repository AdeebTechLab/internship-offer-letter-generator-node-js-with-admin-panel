(function () {
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  window.loadLetter = function () {
    return fetch('/api/letter').then(function (r) {
      if (!r.ok) throw new Error('load failed');
      return r.json();
    });
  };


  function rich(parts) {
    var p = el('p');
    parts.forEach(function (part) {
      if (part.b) p.appendChild(el('b', '', part.t));
      else if (part.i) p.appendChild(el('i', '', part.t));
      else p.appendChild(document.createTextNode(part.t));
    });
    return p;
  }
  function heading(text) {
    var h = el('h3');
    h.appendChild(el('u', '', text));
    return h;
  }
  // **bold** markdown-lite, safely built with text nodes (no innerHTML)
  function mdBold(parent, text) {
    String(text || '').split(/\*\*([^*]+)\*\*/g).forEach(function (chunk, idx) {
      if (!chunk) return;
      if (idx % 2 === 1) parent.appendChild(el('b', '', chunk));
      else parent.appendChild(document.createTextNode(chunk));
    });
  }

  function header(d) {
    var header = el('div', 'letter-header');
    var htop = el('div', 'header-top');
    var logo = el('img', 'logo'); logo.src = 'assets/logo-adeeb.png'; logo.alt = '';
    htop.appendChild(logo);
    var brand = el('div', 'brand');
    brand.appendChild(el('div', 'adeeb', 'ADEEB'));
    var tech = el('div', 'tech');
    tech.appendChild(el('span', 'orange', 'TECHNOLOGY '));
    tech.appendChild(el('span', 'hub', 'HUB'));
    brand.appendChild(tech);
    brand.appendChild(el('div', 'tag', 'DIGITAL TECH EXPERT SOFTWARE HOUSE'));
    htop.appendChild(brand);
    var contact = el('div', 'contact');
    [['assets/icon-phone.png', d.phone || '+9230 92 333 121', 'https://wa.me/' + String(d.phone || '').replace(/[^0-9]/g, '')],
     ['assets/icon-email.png', d.email || 'info@AdeebTechHub.com', 'mailto:' + (d.email || 'info@AdeebTechHub.com')],
     ['assets/icon-web.png', d.website || 'www.AdeebTechHub.com', 'https://' + String(d.website || 'www.AdeebTechHub.com').replace(/^https?:\/\//, '')],
     ['assets/icon-location.png', d.address || 'Green Town Bahawalpur Pak.', d.mapLink || 'https://maps.app.goo.gl/crGNckYpvDn5Mxq68']].forEach(function (pair) {
      var row = el('div');
      var ic = el('img', 'ic'); ic.src = pair[0]; ic.alt = ''; row.appendChild(ic);
      var link = el('a', '', pair[1]); link.href = pair[2]; link.target = '_blank'; link.rel = 'noopener';
      row.appendChild(link);
      contact.appendChild(row);
    });
    htop.appendChild(contact);
    header.appendChild(htop);
    var hbar = el('img', 'header-bar'); hbar.src = 'assets/header-bar.png'; hbar.alt = '';
    header.appendChild(hbar);
    return header;
  }

  function metaRow(d) {
    var meta = el('div', 'meta-row');
    [['NTN:', d.ntn], ['Proprietor:', d.proprietor]].forEach(function (pair) {
      var s = el('span'); s.appendChild(el('b', '', pair[0] + ' '));
      s.appendChild(el('span', 'u', pair[1] || '')); meta.appendChild(s);
    });
    meta.appendChild(el('span', 'spacer'));
    [['Date:', d.letterDate], ['Ref.No:', d.refNo]].forEach(function (pair) {
      var s = el('span'); s.appendChild(el('b', '', pair[0] + ' '));
      s.appendChild(el('span', 'u', pair[1] || '')); meta.appendChild(s);
    });
    return meta;
  }

  function page(d, fill, plain) {
    var L = el('div', 'letter');
    if (!plain) L.appendChild(header(d));
    var C = el('div', 'letter-content' + (plain ? ' plain-content' : ''));
    if (!plain) C.appendChild(metaRow(d));
    fill(C);
    L.appendChild(C);
    if (plain) return L;
    var qrRow = el('div', 'qr-row');
    qrRow.appendChild(el('div', 'ref', 'Reference No. Verification.'));
    var qr = el('img'); qr.src = 'assets/qr-code.png'; qr.alt = '';
    qrRow.appendChild(qr);
    L.appendChild(qrRow);
    var footer = el('img', 'letter-footer'); footer.src = 'assets/footer-services.png'; footer.alt = '';
    L.appendChild(footer);
    return L;
  }

  window.renderLetter = function (d, mount) {
    mount.innerHTML = '';
    var p1 = page(d, function (C) {
      C.appendChild(el('div', 'title', d.letterTitle || 'INTERNSHIP OFFER LETTER'));
      var body = el('div', 'letter-body');
      var dear = el('p');
      dear.appendChild(document.createTextNode('Dear '));
      dear.appendChild(el('b', '', d.candidateName || ''));
      dear.appendChild(document.createTextNode(','));
      dear.appendChild(el('br'));
      dear.appendChild(document.createTextNode('We are pleased to offer you the position of '));
      dear.appendChild(el('b', '', d.position || ''));
      dear.appendChild(document.createTextNode(' at '));
      dear.appendChild(el('b', '', d.company || ''));
      dear.appendChild(document.createTextNode(' Digital Tech Expert Software House. We believe this internship will provide valuable learning opportunities while allowing you to contribute to our team.'));
      body.appendChild(dear);
      body.appendChild(heading('Internship Details'));
      body.appendChild(rich([{ t: 'Duration: ' + (d.duration || '') + ' | ' + (d.hoursPerDay || '') + ' | ' + (d.paymentType || ''), b: true }]));
      body.appendChild(rich([{ t: 'Location: ', b: true }, { t: (d.location || '') + '.' }]));
      body.appendChild(heading('Acceptance'));
      body.appendChild(rich([
        { t: 'We look forward to having you on our team. Please sign and return a copy of this letter to our email ' },
        { t: d.acceptanceEmail || '', b: true },
        { t: ' to confirm your acceptance of this internship offer under the terms mentioned above.' }
      ]));
      body.appendChild(rich([{ t: 'Welcome to ' + (d.company || '') + ' Digital Tech Expert Software House!', i: true }]));
      body.appendChild(rich([{ t: 'Sincerely,' }]));
      C.appendChild(body);
      var ack = el('p', 'ack-heading'); ack.appendChild(el('b', '', d.acknowledgeHeading || 'Acknowledged & accepted by:'));
      C.appendChild(ack);
      var grid = el('div', 'sign-grid');
      var left = el('div', 'sign-col');
      left.appendChild(el('div', 'sig-space'));
      left.appendChild(el('div', 'sign-line'));
      left.appendChild(el('div', 'nm', d.internName || ''));
      left.appendChild(el('div', '', d.internTitle || ''));
      var dt = el('p', 'sig-line'); dt.style.textAlign = 'left'; dt.style.marginTop = '2.6cqw';
      dt.appendChild(el('b', '', (d.internDateLabel || 'Date:') + ' '));
      dt.appendChild(el('span', 'date-line'));
      left.appendChild(dt);
      grid.appendChild(left);
      var right = el('div', 'sign-col');
      var sig = el('div', 'signature', d.signatureText || '');
      sig.style.color = d.signatureColor || '#008000';
      right.appendChild(sig);
      right.appendChild(el('div', 'sign-line'));
      right.appendChild(el('div', 'nm', d.signatoryName || ''));
      right.appendChild(el('div', '', d.signatoryTitle || ''));
      right.appendChild(el('div', '', d.signatoryCompany || ''));
      right.appendChild(el('div', '', d.signatoryTagline || ''));
      grid.appendChild(right);
      C.appendChild(grid);
    });
    mount.appendChild(p1);
    var p2 = page(d, function (C) {
      var terms = el('div', 'letter-body terms-body');
      terms.appendChild(heading('Terms & Conditions'));
      var ul = el('div', 'terms-list'); ul.innerHTML = d.termsHtml || '';
      terms.appendChild(ul);
      C.appendChild(terms);
    }, true);
    p2.classList.add('page2');
    mount.appendChild(p2);
  };
})();
