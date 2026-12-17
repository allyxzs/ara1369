.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1369 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1369 demo

grafico:
	./bin/ara1369 grafico > assets/grafico.svg

serve:
	./bin/ara1369 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1369 grafico > /tmp/ara1369-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1369-grafico-check.svg
	./bin/ara1369 demo > /dev/null
	./bin/ara1369 demo --lang pt > /dev/null
	./bin/ara1369 demo --lang es > /dev/null
	./bin/ara1369 design exemplo/projeto.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
