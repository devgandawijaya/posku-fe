#!/bin/bash

LOG_FILE="deploy.log"

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

stop() {
    log "Stopping containers..."
    docker-compose down 2>&1 | tee -a "$LOG_FILE"
    log "Containers stopped"
}

build() {
    log "Building images..."
    docker-compose build 2>&1 | tee -a "$LOG_FILE"
    log "Build complete"
}

start() {
    log "Starting containers..."
    docker-compose up -d 2>&1 | tee -a "$LOG_FILE"
    log "Containers started"
    docker-compose ps 2>&1 | tee -a "$LOG_FILE"
}

case "$1" in
    stop)
        stop
        ;;
    build)
        build
        ;;
    start)
        start
        ;;
    restart)
        stop
        build
        start
        ;;
    *)
        echo "Usage: $0 {stop|build|start|restart}"
        echo "  stop    - Stop all containers"
        echo "  build   - Build Docker images"
        echo "  start   - Start all containers"
        echo "  restart - Stop, build, and start (all in one command)"
        exit 1
        ;;
esac
