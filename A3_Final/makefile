.PHONY: compilePrisma
compilePrisma:
	cd frontend && npm run compilePrisma

.PHONY: runApp
runApp:
	make compilePrisma && docker-compose up --build
