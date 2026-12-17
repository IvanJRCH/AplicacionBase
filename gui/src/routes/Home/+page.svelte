
<script>
    import Dashboard1 from '../Dashboard1.svelte';

    async function checkAuth() {
        try {
            let req = await fetch('/api/checkAuth',{
                method:'post'
            });
            if( req.status !== 200 ) {
                window.location.href='/';
            }
        } catch(e){
            window.location.href='/';
        }
    }
    checkAuth();

</script>

<Dashboard1>
Hola 😀
</Dashboard1>