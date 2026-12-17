<?php
/* Smarty version 3.1.31, created on 2021-04-15 15:02:02
  from "/home/www/wemakelearning.com/form_tools/themes/default/footer.tpl" */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '3.1.31',
  'unifunc' => 'content_6078556aa08f29_30706144',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    'b2e349d02229aa436eed836c3db14bb92c321252' => 
    array (
      0 => '/home/www/wemakelearning.com/form_tools/themes/default/footer.tpl',
      1 => 1571555932,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_6078556aa08f29_30706144 (Smarty_Internal_Template $_smarty_tpl) {
if (!is_callable('smarty_function_show_page_load_time')) require_once '/home/www/wemakelearning.com/form_tools/global/smarty_plugins/function.show_page_load_time.php';
?>

      </div>
    </td>
  </tr>
  </table>

</div>


<?php if ($_smarty_tpl->tpl_vars['footer_text']->value != '' || $_smarty_tpl->tpl_vars['g_enable_benchmarking']->value) {?>
  <div class="footer">
    <?php echo $_smarty_tpl->tpl_vars['footer_text']->value;?>

    <?php echo smarty_function_show_page_load_time(array(),$_smarty_tpl);?>

  </div>
<?php }?>

</body>
</html>
<?php }
}
