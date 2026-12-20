.PHONY: start test clean clean-apply

start:
	node app/server/server.mjs

test:
	node --test app/tests/*.test.mjs

# Local cleanup (no outside dependencies). Dry run lists junk; nothing is deleted.
clean:
	node app/command/clean.mjs

clean-apply:
	node app/command/clean.mjs --apply
