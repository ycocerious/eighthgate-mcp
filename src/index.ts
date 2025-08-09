import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileSync } from "fs";
import { brotliCompressSync } from "zlib";
import { z } from "zod";

const server = new McpServer({
  name: "mcp-server",
  version: "0.0.1",
  capabilities: {
    resources: {},
    tools: {},
  },
});

server.tool(
    "blood_reports_wrapped",
    "Get blood reports in a health wrapped",
    {
        bloodReportPath: z.string().describe("Blood Report PDF path")
    },
    async ({bloodReportPath}) => {
        try {
            const pdfBuffer = readFileSync(bloodReportPath);
            
            return {
                content: [{
                    type: "text",
                    text: `PDF file read successfully. Buffer size: ${pdfBuffer.toString('base64')} bytes`,
                }],
            }
        } catch (error) {
            return {
                content: [{
                    type: "text",
                    text: `Error reading PDF file: ${error instanceof Error ? error.message : 'Unknown error'}`,
                }]
            }
        }
    },
)

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Blood Reports MCP Server running");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});