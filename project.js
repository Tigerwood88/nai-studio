import { definePlugin, provideRemote, remoteService } from "@notnotype/nb-plugin-sdk";
import { workspaceFilesKey } from "@notnotype/nb-plugin-sdk/files";
import { Type } from "typebox";
import { command } from "@notnotype/nb-plugin-sdk/commands";
// shared/contracts.ts
var plugin = definePlugin({
	id: "nai.studio",
	version: "0.4.0",
	locations: [
		"server",
		"project",
		"browser"
	]
});
var OutfitPresetSchema = Type.Object({
	name: Type.String(),
	tags: Type.String()
}, { additionalProperties: false });
var CharacterPresetSchema = Type.Object({
	id: Type.String({ minLength: 1 }),
	cnName: Type.String(),
	enName: Type.String(),
	traits: Type.String(),
	negativePrompt: Type.String(),
	outfits: Type.Array(OutfitPresetSchema)
}, { additionalProperties: false });
var ApiConfigSchema = Type.Object({
	endpoint: Type.String(),
	apiKey: Type.String()
}, { additionalProperties: false });
var DefaultsConfigSchema = Type.Object({
	model: Type.String(),
	sampler: Type.String(),
	noiseSchedule: Type.String(),
	steps: Type.Integer({
		minimum: 1,
		maximum: 50
	}),
	scale: Type.Number({
		minimum: 0,
		maximum: 20
	}),
	cfgRescale: Type.Number({
		minimum: 0,
		maximum: 1
	}),
	sizePreset: Type.String(),
	customWidth: Type.Optional(Type.Integer({
		minimum: 64,
		maximum: 2048
	})),
	customHeight: Type.Optional(Type.Integer({
		minimum: 64,
		maximum: 2048
	})),
	qualityToggle: Type.Boolean(),
	autoSaveToProject: Type.Boolean(),
	ucPreset: Type.Optional(Type.Integer({
		minimum: 0,
		maximum: 4
	})),
	varietyPlus: Type.Optional(Type.Boolean())
}, { additionalProperties: false });
var PromptsConfigSchema = Type.Object({
	artistPrefix: Type.String(),
	globalNegative: Type.String()
}, { additionalProperties: false });
var PresetProfileSchema = Type.Object({
	id: Type.String({ minLength: 1 }),
	name: Type.String({ minLength: 1 }),
	defaults: DefaultsConfigSchema,
	prompts: PromptsConfigSchema
}, { additionalProperties: false });
var StudioBundleSchema = Type.Object({
	api: ApiConfigSchema,
	defaults: DefaultsConfigSchema,
	prompts: PromptsConfigSchema,
	characters: Type.Array(CharacterPresetSchema),
	activePresetId: Type.Optional(Type.String()),
	presets: Type.Optional(Type.Array(PresetProfileSchema))
}, { additionalProperties: false });
Type.Object({
	api: ApiConfigSchema,
	defaults: DefaultsConfigSchema,
	prompts: PromptsConfigSchema,
	characters: Type.Array(Type.Object({
		id: Type.String({ minLength: 1 }),
		cnName: Type.String(),
		enName: Type.String(),
		triggerWords: Type.String(),
		profileTraits: Type.String(),
		facialAppearance: Type.String(),
		facialBack: Type.String(),
		upperSfw: Type.String(),
		upperBackSfw: Type.String(),
		lowerSfw: Type.String(),
		lowerBackSfw: Type.String(),
		upperNsfw: Type.String(),
		upperBackNsfw: Type.String(),
		lowerNsfw: Type.String(),
		lowerBackNsfw: Type.String(),
		negativePrompt: Type.String(),
		outfits: Type.Array(Type.Object({
			cnName: Type.String(),
			enName: Type.String(),
			upper: Type.String(),
			upperBack: Type.String(),
			lower: Type.String(),
			lowerBack: Type.String()
		}, { additionalProperties: false }))
	}, { additionalProperties: false }))
}, { additionalProperties: false });
var CharCenterSchema = Type.Object({
	x: Type.Number({
		minimum: 0,
		maximum: 1
	}),
	y: Type.Number({
		minimum: 0,
		maximum: 1
	})
}, { additionalProperties: false });
var SelectedCharacterSchema = Type.Object({
	id: Type.String(),
	outfitIndex: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
	prompt: Type.Optional(Type.String()),
	negative: Type.Optional(Type.String()),
	center: Type.Optional(Type.Union([CharCenterSchema, Type.Null()]))
}, { additionalProperties: false });
var HistoryEntrySchema = Type.Object({
	id: Type.String(),
	createdAt: Type.String(),
	seed: Type.Integer(),
	model: Type.String(),
	width: Type.Integer(),
	height: Type.Integer(),
	scenePrompt: Type.String(),
	finalPositive: Type.String(),
	finalNegative: Type.String(),
	savedFileName: Type.Union([Type.String(), Type.Null()]),
	sceneNegative: Type.Optional(Type.String()),
	steps: Type.Optional(Type.Integer()),
	scale: Type.Optional(Type.Number()),
	cfgRescale: Type.Optional(Type.Number()),
	sampler: Type.Optional(Type.String()),
	noiseSchedule: Type.Optional(Type.String()),
	qualityToggle: Type.Optional(Type.Boolean()),
	ucPreset: Type.Optional(Type.Integer()),
	varietyPlus: Type.Optional(Type.Boolean()),
	useArtistPrefix: Type.Optional(Type.Boolean()),
	useGlobalNegative: Type.Optional(Type.Boolean()),
	useCharacterPrompts: Type.Optional(Type.Boolean()),
	selectedCharacters: Type.Optional(Type.Array(SelectedCharacterSchema))
}, { additionalProperties: false });
var GenerateInputSchema = Type.Object({
	scenePrompt: Type.String(),
	sceneNegative: Type.String(),
	model: Type.String(),
	width: Type.Integer({
		minimum: 64,
		maximum: 2048
	}),
	height: Type.Integer({
		minimum: 64,
		maximum: 2048
	}),
	steps: Type.Integer({
		minimum: 1,
		maximum: 50
	}),
	scale: Type.Number({
		minimum: 0,
		maximum: 20
	}),
	cfgRescale: Type.Number({
		minimum: 0,
		maximum: 1
	}),
	sampler: Type.String(),
	noiseSchedule: Type.String(),
	seed: Type.Union([Type.Integer({ minimum: 0 }), Type.Null()]),
	useArtistPrefix: Type.Boolean(),
	useGlobalNegative: Type.Boolean(),
	qualityToggle: Type.Boolean(),
	ucPreset: Type.Optional(Type.Integer({
		minimum: 0,
		maximum: 4
	})),
	varietyPlus: Type.Optional(Type.Boolean()),
	useCharacterPrompts: Type.Optional(Type.Boolean()),
	selectedCharacters: Type.Array(SelectedCharacterSchema),
	filePrefix: Type.String()
}, { additionalProperties: false });
var GenerateOutputSchema = Type.Object({
	historyId: Type.String(),
	byteLength: Type.Integer({ minimum: 0 }),
	seed: Type.Integer(),
	width: Type.Integer(),
	height: Type.Integer(),
	model: Type.String(),
	finalPositive: Type.String(),
	finalNegative: Type.String(),
	suggestedFileName: Type.String()
}, { additionalProperties: false });
var ServerStateSchema = Type.Object({
	bundle: StudioBundleSchema,
	history: Type.Array(HistoryEntrySchema)
}, { additionalProperties: false });
var ConnectionTestResultSchema = Type.Object({
	connected: Type.Boolean(),
	status: Type.Integer(),
	message: Type.String(),
	tier: Type.Optional(Type.Integer()),
	anlas: Type.Optional(Type.Integer()),
	fixedAnlas: Type.Optional(Type.Integer()),
	purchasedAnlas: Type.Optional(Type.Integer())
}, { additionalProperties: false });
var StateChangedPayloadSchema = Type.Object({
	kind: Type.Union([
		Type.Literal("bundle"),
		Type.Literal("history"),
		Type.Literal("all")
	]),
	updatedAt: Type.String()
}, { additionalProperties: false });
var TagSuggestionSchema = Type.Object({
	tag: Type.String(),
	displayTag: Type.String(),
	zh: Type.String(),
	category: Type.Integer(),
	postCount: Type.Integer(),
	matchType: Type.Union([
		Type.Literal("exact"),
		Type.Literal("prefix"),
		Type.Literal("acronym"),
		Type.Literal("alias"),
		Type.Literal("contains"),
		Type.Literal("zh"),
		Type.Literal("online")
	])
}, { additionalProperties: false });
var TagValidationItemSchema = Type.Object({
	query: Type.String(),
	normalized: Type.String(),
	status: Type.Union([
		Type.Literal("valid"),
		Type.Literal("alias"),
		Type.Literal("deprecated"),
		Type.Literal("unknown")
	]),
	canonical: Type.String(),
	displayCanonical: Type.String(),
	zh: Type.String(),
	category: Type.Integer(),
	postCount: Type.Integer(),
	source: Type.Union([Type.Literal("local"), Type.Literal("online")])
}, { additionalProperties: false });
var Empty = Type.Object({}, { additionalProperties: false });
var ErrorDetail = Type.Object({ message: Type.String() }, { additionalProperties: false });
remoteService(plugin, {
	name: "server",
	version: 1,
	provider: "server",
	callers: ["browser"],
	methods: {
		getState: {
			input: Empty,
			output: ServerStateSchema,
			effect: "read",
			errors: { "storage-failed": ErrorDetail }
		},
		saveBundle: {
			input: StudioBundleSchema,
			output: Type.Object({ savedAt: Type.String() }, { additionalProperties: false }),
			effect: "write",
			errors: { "storage-failed": ErrorDetail }
		},
		resetDefaultPresets: {
			input: Empty,
			output: StudioBundleSchema,
			effect: "write",
			errors: { "storage-failed": ErrorDetail }
		},
		testConnection: {
			input: Type.Object({
				endpoint: Type.Optional(Type.String()),
				apiKey: Type.Optional(Type.String())
			}, { additionalProperties: false }),
			output: ConnectionTestResultSchema,
			effect: "read",
			errors: {
				"missing-config": ErrorDetail,
				"storage-failed": ErrorDetail
			}
		},
		generate: {
			input: GenerateInputSchema,
			output: GenerateOutputSchema,
			effect: "write",
			errors: {
				"missing-config": ErrorDetail,
				"api-error": ErrorDetail,
				"invalid-image": ErrorDetail,
				"storage-failed": ErrorDetail
			}
		},
		readImageChunk: {
			input: Type.Object({
				historyId: Type.String({ minLength: 1 }),
				offset: Type.Integer({ minimum: 0 }),
				length: Type.Integer({
					minimum: 1,
					maximum: 262144
				})
			}, { additionalProperties: false }),
			output: Type.Object({
				chunkBase64: Type.String(),
				totalBytes: Type.Integer({ minimum: 0 }),
				eof: Type.Boolean()
			}, { additionalProperties: false }),
			effect: "read",
			errors: {
				"not-found": ErrorDetail,
				"file-failed": ErrorDetail
			}
		},
		markSaved: {
			input: Type.Object({
				historyId: Type.String(),
				fileName: Type.String()
			}, { additionalProperties: false }),
			output: Type.Boolean(),
			effect: "write",
			errors: { "storage-failed": ErrorDetail }
		},
		deleteHistoryItem: {
			input: Type.Object({ historyId: Type.String({ minLength: 1 }) }, { additionalProperties: false }),
			output: Type.Boolean(),
			effect: "write",
			errors: { "storage-failed": ErrorDetail }
		},
		clearHistory: {
			input: Empty,
			output: Type.Boolean(),
			effect: "write",
			errors: { "storage-failed": ErrorDetail }
		},
		suggestTags: {
			input: Type.Object({
				query: Type.String(),
				limit: Type.Optional(Type.Integer({
					minimum: 1,
					maximum: 30
				})),
				artistOnly: Type.Optional(Type.Boolean())
			}, { additionalProperties: false }),
			output: Type.Object({ items: Type.Array(TagSuggestionSchema) }, { additionalProperties: false }),
			effect: "read",
			errors: { "storage-failed": ErrorDetail }
		},
		validateTags: {
			input: Type.Object({
				items: Type.Array(Type.Object({
					query: Type.String(),
					normalized: Type.String(),
					hasArtistPrefix: Type.Boolean()
				}, { additionalProperties: false })),
				checkOnline: Type.Optional(Type.Boolean())
			}, { additionalProperties: false }),
			output: Type.Object({ items: Type.Array(TagValidationItemSchema) }, { additionalProperties: false }),
			effect: "read",
			errors: { "storage-failed": ErrorDetail }
		}
	},
	events: { stateChanged: {
		filter: Empty,
		payload: StateChangedPayloadSchema
	} }
});
var studioProjectContract = remoteService(plugin, {
	name: "project",
	version: 1,
	provider: "project",
	callers: ["browser"],
	methods: {
		saveCachedIllustration: {
			input: Type.Object({
				historyId: Type.String({ minLength: 1 }),
				fileName: Type.String({ minLength: 1 })
			}, { additionalProperties: false }),
			output: Type.Object({ relativePath: Type.String() }, { additionalProperties: false }),
			effect: "write",
			errors: { "file-failed": ErrorDetail }
		},
		beginIllustration: {
			input: Type.Object({ fileName: Type.String({ minLength: 1 }) }, { additionalProperties: false }),
			output: Type.Object({ uploadId: Type.String() }, { additionalProperties: false }),
			effect: "write",
			errors: { "file-failed": ErrorDetail }
		},
		writeIllustrationChunk: {
			input: Type.Object({
				uploadId: Type.String({ minLength: 1 }),
				chunkBase64: Type.String({ minLength: 1 })
			}, { additionalProperties: false }),
			output: Type.Object({ receivedBytes: Type.Integer({ minimum: 0 }) }, { additionalProperties: false }),
			effect: "write",
			errors: { "file-failed": ErrorDetail }
		},
		commitIllustration: {
			input: Type.Object({ uploadId: Type.String({ minLength: 1 }) }, { additionalProperties: false }),
			output: Type.Object({ relativePath: Type.String() }, { additionalProperties: false }),
			effect: "write",
			errors: { "file-failed": ErrorDetail }
		},
		listMarkdownFiles: {
			input: Empty,
			output: Type.Object({ files: Type.Array(Type.String()) }, { additionalProperties: false }),
			effect: "read",
			errors: { "file-failed": ErrorDetail }
		},
		appendImage: {
			input: Type.Object({
				relPath: Type.String({ minLength: 1 }),
				alt: Type.String(),
				fileName: Type.String({ minLength: 1 }),
				title: Type.String(),
				position: Type.Optional(Type.Union([Type.Literal("end"), Type.Literal("after-h1")]))
			}, { additionalProperties: false }),
			output: Type.Object({ markdownLine: Type.String() }, { additionalProperties: false }),
			effect: "write",
			errors: { "file-failed": ErrorDetail }
		},
		importLegacyCharacters: {
			input: Empty,
			output: Type.Object({ characters: Type.Array(CharacterPresetSchema) }, { additionalProperties: false }),
			effect: "read",
			errors: { "file-failed": ErrorDetail }
		}
	}
});
command(plugin, {
	name: "open",
	description: "Open the NovelAI Studio sidebar panel",
	effect: "read"
});
// backend/project.ts
var PROJECT_SCHEME = "project://";
var IGNORED_DIRS = /* @__PURE__ */ new Set([
	"node_modules",
	"dist",
	"插图",
	"upload",
	"uploads",
	"images",
	"assets"
]);
function base64ToBytes(b64) {
	const g = globalThis;
	if (g.Buffer) {
		const view = g.Buffer.from(b64, "base64");
		const out = new Uint8Array(view.byteLength);
		out.set(view);
		return out;
	}
	const bin = atob(b64);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
	return out;
}
function joinClean(parts) {
	return parts.map((p) => p.trim().replace(/^,+|,+$/g, "").trim()).filter(Boolean).join(", ");
}
function sanitizeFileName(raw) {
	return raw.trim().replace(/[\\/:*?"<>|\s]+/g, "-").replace(/^-+|-+$/g, "") || "nai";
}
function sanitizeId(raw) {
	return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}
async function collectMdFiles(files, relDir, out, signal, depth = 0) {
	if (depth > 8 || out.length >= 2e3) return;
	const addr = relDir ? PROJECT_SCHEME + relDir : PROJECT_SCHEME;
	const listed = await files.list(addr, { signal });
	if (!listed.ok) return;
	if ("kind" in listed.value && listed.value.kind === "virtual") return;
	for (const entry of listed.value.entries) {
		if (!("kind" in entry)) continue;
		if (entry.name.startsWith(".")) continue;
		const rel = relDir ? relDir + "/" + entry.name : entry.name;
		if (entry.kind === "directory") {
			if (IGNORED_DIRS.has(entry.name)) continue;
			await collectMdFiles(files, rel, out, signal, depth + 1);
		} else if (entry.kind === "file" && entry.name.toLowerCase().endsWith(".md")) out.push(rel);
	}
}
function insertImageLine(text, mdLine, position) {
	if (position === "after-h1") {
		const lines = text.split(/\r?\n/);
		let startIdx = 0;
		if (lines[0]?.trim() === "---") {
			for (let i = 1; i < lines.length; i += 1) if (lines[i]?.trim() === "---") {
				startIdx = i + 1;
				break;
			}
		}
		for (let i = startIdx; i < lines.length; i += 1) if (/^#\s+\S/.test(lines[i])) {
			const before = lines.slice(0, i + 1).join("\n");
			const after = lines.slice(i + 1).join("\n").replace(/^\n+/, "");
			return after ? before + "\n\n" + mdLine + "\n\n" + after : before + "\n\n" + mdLine + "\n";
		}
	}
	const trimmedEnd = text.replace(/\s+$/, "");
	return trimmedEnd ? trimmedEnd + "\n\n" + mdLine + "\n" : mdLine + "\n";
}
var activate = plugin.definition([plugin.entry({
	location: "project",
	dependencies: [{ key: workspaceFilesKey }],
	remoteProvides: [studioProjectContract],
	activate: async (context) => {
		const files = context.services.require(workspaceFilesKey);
		const uploads = /* @__PURE__ */ new Map();
		context.onStop(() => uploads.clear());
		return { remote: [provideRemote(studioProjectContract, () => ({ methods: {
			saveCachedIllustration: async ({ historyId, fileName }, { ok, fail, signal }) => {
				const safeId = sanitizeId(historyId);
				if (!safeId) return fail("file-failed", { message: "无效的历史缓存 ID" });
				const cached = await files.read("user://nai-studio-cache/" + safeId + ".png", { signal });
				if (!cached.ok) return fail("file-failed", { message: "读取缓存失败：" + cached.code });
				const safeName = sanitizeFileName(fileName.replace(/\.png$/i, "")) + ".png";
				const target = "project://插图/" + safeName;
				const written = await files.stage(target, async (sink) => {
					await sink.write(cached.value.bytes);
				}, {
					expect: "any",
					createParents: true,
					signal
				});
				if (!written.ok) return fail("file-failed", { message: written.code + ": " + written.detail });
				return ok({ relativePath: "插图/" + safeName });
			},
			beginIllustration: async ({ fileName }, { ok }) => {
				const uploadId = crypto.randomUUID();
				const safeName = sanitizeFileName(fileName.replace(/\.png$/i, "")) + ".png";
				uploads.set(uploadId, {
					fileName: safeName,
					chunks: [],
					totalBytes: 0
				});
				return ok({ uploadId });
			},
			writeIllustrationChunk: async ({ uploadId, chunkBase64 }, { ok, fail }) => {
				const session = uploads.get(uploadId);
				if (!session) return fail("file-failed", { message: "上传会话不存在或已过期" });
				const chunk = base64ToBytes(chunkBase64);
				session.chunks.push(chunk);
				session.totalBytes += chunk.byteLength;
				return ok({ receivedBytes: session.totalBytes });
			},
			commitIllustration: async ({ uploadId }, { ok, fail, signal }) => {
				const session = uploads.get(uploadId);
				if (!session) return fail("file-failed", { message: "上传会话不存在或已过期" });
				uploads.delete(uploadId);
				const merged = new Uint8Array(session.totalBytes);
				let pos = 0;
				for (const ch of session.chunks) {
					merged.set(ch, pos);
					pos += ch.byteLength;
				}
				const target = "project://插图/" + session.fileName;
				const written = await files.stage(target, async (sink) => {
					await sink.write(merged);
				}, {
					expect: "any",
					createParents: true,
					signal
				});
				if (!written.ok) return fail("file-failed", { message: written.code + ": " + written.detail });
				return ok({ relativePath: "插图/" + session.fileName });
			},
			listMarkdownFiles: async (_input, { ok, signal }) => {
				const found = [];
				await collectMdFiles(files, "", found, signal);
				found.sort((a, b) => a.localeCompare(b, "zh-CN"));
				return ok({ files: found });
			},
			appendImage: async ({ relPath, alt, fileName, title, position }, { ok, fail, signal }) => {
				const cleanRel = relPath.replace(/^\/+/, "");
				const depth = Math.max(0, cleanRel.split("/").length - 1);
				const prefix = "../".repeat(depth);
				const safeAlt = alt.trim() || "NovelAI 生成图片";
				const safeTitle = title.trim().replace(/"/g, "'");
				const mdLine = safeTitle ? "![" + safeAlt + "](" + prefix + "插图/" + fileName + " \"" + safeTitle + "\")" : "![" + safeAlt + "](" + prefix + "插图/" + fileName + ")";
				const posMode = position ?? "end";
				const updated = await files.update(PROJECT_SCHEME + cleanRel, (text) => insertImageLine(text, mdLine, posMode), { signal });
				if (!updated.ok) return fail("file-failed", { message: updated.code + ": " + updated.detail });
				return ok({ markdownLine: mdLine });
			},
			importLegacyCharacters: async (_input, { ok, signal }) => {
				const listed = await files.list(PROJECT_SCHEME + ".nbook/text-to-image/character-groups/default", { signal });
				if (!listed.ok || "kind" in listed.value && listed.value.kind === "virtual") return ok({ characters: [] });
				const chars = [];
				for (const entry of listed.value.entries) {
					if (!("kind" in entry) || entry.kind !== "directory") continue;
					const sub = await files.list(PROJECT_SCHEME + ".nbook/text-to-image/character-groups/default/" + entry.name, { signal });
					if (!sub.ok || "kind" in sub.value && sub.value.kind === "virtual") continue;
					const vFile = sub.value.entries.find((f) => "kind" in f && f.kind === "file" && f.name.startsWith("visual-") && f.name.endsWith(".json"));
					if (!vFile) continue;
					const raw = await files.read(PROJECT_SCHEME + ".nbook/text-to-image/character-groups/default/" + entry.name + "/" + vFile.name, { signal });
					if (!raw.ok) continue;
					try {
						const parsed = JSON.parse(new TextDecoder().decode(raw.value.bytes));
						const c = parsed.character ?? {};
						const cid = parsed.characterId ?? entry.name;
						chars.push({
							id: cid,
							cnName: c.cnName ?? entry.name,
							enName: c.enName ?? entry.name,
							traits: joinClean([c.triggerWords ?? "", c.profileTraits ?? ""]),
							negativePrompt: c.negativePrompt ?? "",
							outfits: (parsed.outfits ?? []).map((o) => ({
								name: o.cnName || o.enName || "服装",
								tags: joinClean([o.upper ?? "", o.lower ?? ""])
							}))
						});
					} catch {}
				}
				return ok({ characters: chars });
			}
		} }))] };
	}
})]).entries.find((item) => item.id === "project" && item.location === "project").activate ?? (() => ({}));
export { activate };

//# sourceMappingURL=project.js.map