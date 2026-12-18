# Contributing

1. Branch from `main`: `feature/<short-name>`.
2. Keep controllers thin; put logic in services; return DTOs, never entities.
3. Add tests with every change (`mvn test`, `npm test`).
4. Never commit secrets; configuration goes through environment variables.
5. Open a pull request describing what changed and how you tested it.
