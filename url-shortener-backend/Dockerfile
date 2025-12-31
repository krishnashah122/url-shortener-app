# Build stage with Maven and JDK 21
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /url-shortener-app

# Copy pom.xml and download dependencies first (improves caching)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy project source code
COPY src ./src

# Build the jar file without running tests
RUN mvn clean package -DskipTests

# Run stage with JDK 21 runtime
FROM eclipse-temurin:21-jdk
WORKDIR /url-shortener-app

# Copy the built jar from build stage
COPY --from=build /url-shortener-app/target/url-shortener-app-0.0.1-SNAPSHOT.jar .

# Expose default Spring Boot port
EXPOSE 8080

# Run the Spring Boot jar
ENTRYPOINT ["java","-jar","/url-shortener-app/url-shortener-app-0.0.1-SNAPSHOT.jar"]
