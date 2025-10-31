export class LoadBalancer {
    constructor(servers = []) {
        this.servers = servers;
        this.current = 0;
    }

    getNextServer() {
        if (this.servers.length === 0) {
            throw new Error("No servers available for load balancing");
        }
        const server = this.servers[this.current];
        this.current = (this.current + 1) % this.servers.length;
        return server;
    }
}
