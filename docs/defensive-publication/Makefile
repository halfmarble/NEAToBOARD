# Regenerate defensive_publication.pdf from the markdown source.
#
# This is the recipe used to produce the PDF published in the
# Technical Disclosure Commons (www.tdcommons.org/dpubs_series/10442).
# That PDF is version 1.0; the source here is version 1.1 (its section 8).
# The PDF is committed for convenience; run
# `make pdf` to reproduce it from DEFENSIVE_PUBLICATION.md + style.css.
#
# Requirements:
#   - pandoc            (markdown -> self-contained HTML)
#   - a headless Chrome/Chromium  (HTML -> PDF; no LaTeX needed)
#
# On a non-macOS host, or if Chrome lives elsewhere, override CHROME, e.g.:
#   make pdf CHROME=chromium
#   make pdf CHROME=/usr/bin/google-chrome

SRC   := DEFENSIVE_PUBLICATION.md
CSS   := style.css
HTML  := defensive_publication.html
PDF   := defensive_publication.pdf
TITLE := Defensive Publication tdcommons.org/dpubs_series/10442

CHROME ?= /Applications/Google Chrome.app/Contents/MacOS/Google Chrome

.PHONY: pdf clean
pdf: $(PDF)

$(PDF): $(SRC) $(CSS)
	pandoc $(SRC) --standalone --embed-resources -V pagetitle="$(TITLE)" -c $(CSS) -o $(HTML)
	rm -f $(PDF).tmp
	"$(CHROME)" --headless=new --disable-gpu --no-pdf-header-footer \
		--print-to-pdf="$(CURDIR)/$(PDF).tmp" "file://$(CURDIR)/$(HTML)"; \
	status=$$?; rm -f $(HTML); \
	if [ $$status -ne 0 ] || [ "$$(head -c 5 $(PDF).tmp 2>/dev/null)" != "%PDF-" ] \
		|| ! tail -c 1024 $(PDF).tmp | grep -aq '%%EOF'; then \
		echo "error: Chrome wrote no complete PDF (exit $$status); $(PDF) is unchanged" >&2; \
		rm -f $(PDF).tmp; exit 1; \
	fi
	mv -f $(PDF).tmp $(PDF)

clean:
	rm -f $(HTML) $(PDF) $(PDF).tmp
