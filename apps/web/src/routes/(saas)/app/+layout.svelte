<script lang="ts">
  import Footer from "@saas/shared/components/Footer.svelte";
  import NavBar from "@saas/shared/components/NavBar.svelte";
  import type { LayoutServerData } from "./$types";

  interface Props {
    data: LayoutServerData;
    children?: import('svelte').Snippet;
  }

  let { data, children }: Props = $props();
  let teamMembership = $derived(data.teamMembership);
  let user = $derived(data.user);
  let teams = $derived(data.teams);
  let isAdmin = $derived(data.isAdmin);
</script>

<div>
  <NavBar {user} {teamMembership} {teams} {isAdmin} />
  <main class="min-h-[calc(100vh-12rem)]">
    {@render children?.()}
  </main>
  <Footer />
</div>
