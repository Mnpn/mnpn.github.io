<div class="container" aria-hidden="true">
	<div class="tie">
		{#each { length: 4 }, k}
			<div class="middle" style:--k={k}></div>
			<div class="middle inner" style:--k={k}></div>
		{/each}
	</div>
</div>

<style>
	.container {
		position: fixed;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		overflow: hidden;
		opacity: 0.39;
	}

	.tie {
		--size: 200px;
		--height: 32px;
		--thick: 8px;
		--line: 1.5px;
		--grey: #a3a3a3;
		--pose: perspective(1200px) rotateZ(-10deg) rotateY(10deg);

		position: absolute;
		bottom: 6rem;
		left: 4rem;
		width: var(--size);
		height: var(--size);
		transform-style: preserve-3d;
		will-change: transform;
		animation: spin 20s linear infinite;
	}

	.middle {
		--w: var(--size);
		position: absolute;
		left: calc(50% - var(--w) / 2);
		top: calc(50% - var(--height) / 2);
		width: var(--w);
		height: var(--height);
		box-sizing: border-box;
		border: var(--line) solid var(--grey);
		background: linear-gradient(transparent 34%, var(--color-miku-pink) 0 66%, transparent 0)
			padding-box;
		transform: rotateZ(calc(var(--k) * 90deg)) translateY(calc(var(--w) / 2)) rotateX(90deg);
	}
	.middle.inner {
		--w: calc(var(--size) - var(--thick) * 2);
		background: none;
	}

	@keyframes spin {
		from {
			transform: var(--pose) rotateX(0deg) rotateY(90deg);
		}
		to {
			transform: var(--pose) rotateX(180deg) rotateY(90deg);
		}
	}

	/* place next to title in <md size */
	@media (width < 48rem) {
		.container {
			position: absolute;
		}
		.tie {
			scale: 0.39;
			top: -1rem;
			right: -3rem;
			bottom: auto;
			left: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tie {
			animation: none;
			transform: var(--pose) rotateX(30deg) rotateY(90deg);
		}
	}
</style>
